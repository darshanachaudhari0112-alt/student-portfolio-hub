import express, { type Request, type Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

// Server-side authoritative pricing (in INR paise) — never accept amounts from client.
const PREMIUM_PLAN_ID = 'student-portfolio-premium';
const PREMIUM_AMOUNT_PAISE = 9900; // ₹99.00
const PREMIUM_AMOUNT_INR = 99;
const PLAN_DURATION_DAYS = 30;

const ALLOWED_PAYMENT_METHODS = new Set([
  'UPI',
  'Google Pay',
  'PhonePe',
  'Debit Card',
  'Credit Card',
  'Net Banking',
]);

const RAZORPAY_KEY_ID = (process.env.RAZORPAY_KEY_ID || '').trim();
const RAZORPAY_KEY_SECRET = (process.env.RAZORPAY_KEY_SECRET || '').trim();
const HAS_LIVE_RAZORPAY =
  Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET) &&
  !RAZORPAY_KEY_ID.includes('REPLACE_WITH') &&
  !RAZORPAY_KEY_SECRET.includes('REPLACE_WITH');

const SANDBOX_SIGNING_KEY =
  (process.env.SESSION_SIGNING_SECRET || '').trim() ||
  crypto.randomBytes(32).toString('hex');

interface StoredOrder {
  orderId: string;
  planId: string;
  amountPaise: number;
  currency: 'INR';
  mode: 'live' | 'sandbox';
  studentEmail: string;
  studentName: string;
  autoRenewConsent: boolean;
  createdAt: string;
  consumed: boolean;
}

interface VerifiedPaymentRecord {
  transactionId: string;
  orderId: string;
  planName: string;
  amountInr: number;
  method: string;
  status: 'Success';
  mode: 'live' | 'sandbox';
  startDate: string;
  expiryDate: string;
  membershipStatus: 'Active';
  autoRenew: boolean;
  studentEmail: string;
  studentName: string;
  createdAt: string;
}

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

const ordersStore = new Map<string, StoredOrder>();
const paymentsStore = new Map<string, VerifiedPaymentRecord>();
const inquiriesStore: ContactInquiry[] = [];

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

function computeHmacHex(payload: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

function safeHexEqual(a: string, b: string): boolean {
  if (!a || !b || a.length !== b.length) return false;
  try {
    return crypto.timingSafeEqual(Buffer.from(a, 'hex'), Buffer.from(b, 'hex'));
  } catch {
    return false;
  }
}

function formatDateIso(date: Date): string {
  return date.toISOString().split('T')[0];
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '256kb' }));

  // Minimal security headers suited for embedded preview iframe
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Public gateway status (never exposes secrets)
  app.get('/api/payments/config', (_req: Request, res: Response) => {
    res.json({
      planId: PREMIUM_PLAN_ID,
      planName: 'Student Portfolio Premium',
      amountInr: PREMIUM_AMOUNT_INR,
      amountPaise: PREMIUM_AMOUNT_PAISE,
      currency: 'INR',
      durationDays: PLAN_DURATION_DAYS,
      gatewayMode: HAS_LIVE_RAZORPAY ? 'live' : 'sandbox',
      keyId: HAS_LIVE_RAZORPAY ? RAZORPAY_KEY_ID : null,
      supportedMethods: Array.from(ALLOWED_PAYMENT_METHODS),
    });
  });

  // Create Razorpay Order (authoritative amount on server)
  app.post('/api/payments/create-order', async (req: Request, res: Response) => {
    const planId = sanitizeText(req.body?.planId, 80) || PREMIUM_PLAN_ID;
    const studentName = sanitizeText(req.body?.studentName, 120) || 'Student Member';
    const studentEmail = sanitizeText(req.body?.studentEmail, 160).toLowerCase();
    const autoRenewConsent = req.body?.autoRenewConsent === true;

    if (planId !== PREMIUM_PLAN_ID) {
      res.status(400).json({ error: 'Invalid subscription plan selected.' });
      return;
    }

    if (studentEmail && !isValidEmail(studentEmail)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    if (HAS_LIVE_RAZORPAY) {
      try {
        const authHeader = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
        const receipt = `sph_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;
        const razorpayRes = await fetch('https://api.razorpay.com/v1/orders', {
          method: 'POST',
          headers: {
            Authorization: `Basic ${authHeader}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            amount: PREMIUM_AMOUNT_PAISE,
            currency: 'INR',
            receipt,
            notes: {
              planId: PREMIUM_PLAN_ID,
              studentName,
              studentEmail,
              autoRenewConsent: String(autoRenewConsent),
            },
          }),
        });

        if (!razorpayRes.ok) {
          res.status(502).json({ error: 'Unable to initialize Razorpay order. Check gateway credentials.' });
          return;
        }

        const rzpOrder = (await razorpayRes.json()) as { id: string; amount: number; currency: string };
        const orderRecord: StoredOrder = {
          orderId: rzpOrder.id,
          planId: PREMIUM_PLAN_ID,
          amountPaise: PREMIUM_AMOUNT_PAISE,
          currency: 'INR',
          mode: 'live',
          studentEmail,
          studentName,
          autoRenewConsent,
          createdAt: new Date().toISOString(),
          consumed: false,
        };
        ordersStore.set(orderRecord.orderId, orderRecord);

        res.json({
          mode: 'live',
          keyId: RAZORPAY_KEY_ID,
          orderId: orderRecord.orderId,
          amount: orderRecord.amountPaise,
          amountInr: PREMIUM_AMOUNT_INR,
          currency: 'INR',
          planName: 'Student Portfolio Premium',
        });
        return;
      } catch {
        res.status(502).json({ error: 'Payment gateway could not be reached. Please try again.' });
        return;
      }
    }

    // Phase 1 sandbox mode: issue server-signed test order for complete interactive flow
    const orderId = `order_sph_${crypto.randomBytes(6).toString('hex')}`;
    const orderRecord: StoredOrder = {
      orderId,
      planId: PREMIUM_PLAN_ID,
      amountPaise: PREMIUM_AMOUNT_PAISE,
      currency: 'INR',
      mode: 'sandbox',
      studentEmail,
      studentName,
      autoRenewConsent,
      createdAt: new Date().toISOString(),
      consumed: false,
    };
    ordersStore.set(orderId, orderRecord);

    const sandboxToken = computeHmacHex(
      `${orderId}|${PREMIUM_AMOUNT_PAISE}|${studentEmail}`,
      SANDBOX_SIGNING_KEY,
    );

    res.json({
      mode: 'sandbox',
      keyId: null,
      orderId,
      sandboxToken,
      amount: PREMIUM_AMOUNT_PAISE,
      amountInr: PREMIUM_AMOUNT_INR,
      currency: 'INR',
      planName: 'Student Portfolio Premium',
    });
  });

  // Verify Razorpay payment signature (HMAC-SHA256) and activate membership
  app.post('/api/payments/verify', (req: Request, res: Response) => {
    const orderId = sanitizeText(req.body?.orderId, 120);
    const paymentId = sanitizeText(req.body?.paymentId, 120);
    const signature = sanitizeText(req.body?.signature, 256);
    const method = sanitizeText(req.body?.method, 40) || 'UPI';

    if (!orderId || !ALLOWED_PAYMENT_METHODS.has(method)) {
      res.status(400).json({ error: 'Invalid payment verification details.' });
      return;
    }

    const storedOrder = ordersStore.get(orderId);
    if (!storedOrder) {
      res.status(404).json({ error: 'Order reference was not found or has expired.' });
      return;
    }

    if (storedOrder.consumed) {
      res.status(409).json({ error: 'This payment order has already been verified.' });
      return;
    }

    let verifiedTxId = paymentId;

    if (storedOrder.mode === 'live') {
      if (!paymentId || !signature) {
        res.status(400).json({ error: 'Missing Razorpay payment ID or signature.' });
        return;
      }
      const expectedSignature = computeHmacHex(`${orderId}|${paymentId}`, RAZORPAY_KEY_SECRET);
      if (!safeHexEqual(expectedSignature, signature)) {
        res.status(400).json({ error: 'Payment signature verification failed.' });
        return;
      }
    } else {
      const expectedToken = computeHmacHex(
        `${orderId}|${storedOrder.amountPaise}|${storedOrder.studentEmail}`,
        SANDBOX_SIGNING_KEY,
      );
      if (!safeHexEqual(expectedToken, signature)) {
        res.status(400).json({ error: 'Sandbox order signature mismatch.' });
        return;
      }
      verifiedTxId = `pay_sph_${crypto.randomBytes(6).toString('hex')}`;
    }

    storedOrder.consumed = true;
    ordersStore.set(orderId, storedOrder);

    const start = new Date();
    const expiry = new Date(start.getTime() + PLAN_DURATION_DAYS * 24 * 60 * 60 * 1000);

    const record: VerifiedPaymentRecord = {
      transactionId: verifiedTxId,
      orderId,
      planName: 'Student Portfolio Premium',
      amountInr: PREMIUM_AMOUNT_INR,
      method,
      status: 'Success',
      mode: storedOrder.mode,
      startDate: formatDateIso(start),
      expiryDate: formatDateIso(expiry),
      membershipStatus: 'Active',
      autoRenew: storedOrder.autoRenewConsent,
      studentEmail: storedOrder.studentEmail,
      studentName: storedOrder.studentName,
      createdAt: start.toISOString(),
    };

    paymentsStore.set(verifiedTxId, record);

    res.json({
      verified: true,
      payment: record,
    });
  });

  // Cancel recurring auto-renew explicitly
  app.post('/api/subscriptions/cancel', (req: Request, res: Response) => {
    const transactionId = sanitizeText(req.body?.transactionId, 120);
    if (transactionId && paymentsStore.has(transactionId)) {
      const existing = paymentsStore.get(transactionId)!;
      existing.autoRenew = false;
      paymentsStore.set(transactionId, existing);
    }
    res.json({
      autoRenew: false,
      message: 'Recurring renewal disabled. Your access remains active through the current period.',
    });
  });

  // Contact & support form submission
  app.post('/api/contact', (req: Request, res: Response) => {
    const name = sanitizeText(req.body?.name, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const topic = sanitizeText(req.body?.topic, 80) || 'General Inquiry';
    const message = sanitizeText(req.body?.message, 1500);

    if (!name || !isValidEmail(email) || message.length < 10) {
      res.status(400).json({ error: 'Please provide your name, a valid email, and a message (min 10 characters).' });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `inq_${crypto.randomBytes(4).toString('hex')}`,
      name,
      email,
      topic,
      message,
      createdAt: new Date().toISOString(),
    };
    inquiriesStore.unshift(inquiry);
    if (inquiriesStore.length > 200) inquiriesStore.pop();

    res.status(201).json({
      received: true,
      ticketId: inquiry.id,
      message: 'Your inquiry has been logged. Our student support team replies within 1 business day.',
    });
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Attach Vite in development or static dist/ in production
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Students Portfolio Hub server running on http://localhost:${PORT} (Razorpay: ${HAS_LIVE_RAZORPAY ? 'live' : 'sandbox'})`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
