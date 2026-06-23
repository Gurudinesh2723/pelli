import nodemailer from 'nodemailer';

// Store OTPs in memory (in production, use Redis or DB)
const otpStore = new Map();

// Lazy-initialized SMTP transporter (env vars aren't available at import time
// because ES module imports are hoisted above dotenv.config())
let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_SERVER || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT_TLS) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    });
    // Verify SMTP connection
    transporter.verify()
      .then(() => console.log('✅ SMTP connected — ready to send emails'))
      .catch(err => console.error('❌ SMTP connection failed:', err.message));
  }
  return transporter;
}

function generateOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

// ──── Send OTP ────
export const sendOtp = async (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ success: false, error: 'Email is required.' });

  const otp = generateOtp();
  otpStore.set(email, { otp, expiresAt: Date.now() + 10 * 60 * 1000, name });

  try {
    await getTransporter().sendMail({
      from: `"Vivaha Wedding Platform" <${process.env.SMTP_USERNAME}>`,
      to: email,
      subject: '🔐 Your Vivaha Verification Code',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background: #FDF8F0; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(139,26,43,0.1);">
          <div style="background: linear-gradient(135deg, #8B1A2B, #6B0F1D); padding: 32px 24px; text-align: center;">
            <h1 style="color: #D4A853; font-size: 2rem; margin: 0; font-family: Georgia, serif;">Vivaha</h1>
            <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 0.9rem;">Your Wedding Journey Begins</p>
          </div>
          <div style="padding: 32px 24px; text-align: center;">
            <p style="font-size: 1rem; color: #2D2D2D; margin-bottom: 8px;">Hello <strong>${name || 'there'}</strong>,</p>
            <p style="font-size: 0.9rem; color: #7A7A7A; margin-bottom: 24px;">Use the verification code below to complete your account creation on Vivaha.</p>
            <div style="background: linear-gradient(135deg, #8B1A2B, #C4364A); display: inline-block; padding: 16px 40px; border-radius: 12px; margin: 8px 0;">
              <span style="font-family: 'Courier New', monospace; font-size: 2rem; font-weight: 800; letter-spacing: 10px; color: #FFFFFF;">${otp}</span>
            </div>
            <p style="font-size: 0.8rem; color: #A0A0A0; margin-top: 24px;">This code expires in <strong>10 minutes</strong>. Do not share it with anyone.</p>
          </div>
          <div style="background: #F5EDE0; padding: 16px 24px; text-align: center; border-top: 1px solid #E8DDD0;">
            <p style="font-size: 0.75rem; color: #A0A0A0; margin: 0;">If you didn't request this code, please ignore this email.</p>
            <p style="font-size: 0.75rem; color: #A0A0A0; margin: 4px 0 0;">© 2026 Vivaha — All-in-One Marriage Planning Platform</p>
          </div>
        </div>
      `,
    });
    console.log(`📧 OTP sent to ${email}`);
    res.json({ success: true, message: 'OTP sent to your email.' });
  } catch (err) {
    console.error('Email send failed:', err.message);
    res.status(500).json({ success: false, error: 'Failed to send email. Please try again.' });
  }
};

// ──── Verify OTP ────
export const verifyOtp = (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) return res.status(400).json({ success: false, error: 'Email and OTP are required.' });

  const stored = otpStore.get(email);
  if (!stored) return res.status(400).json({ success: false, error: 'No OTP found. Please request a new one.' });
  if (Date.now() > stored.expiresAt) {
    otpStore.delete(email);
    return res.status(400).json({ success: false, error: 'OTP expired. Please request a new one.' });
  }
  if (stored.otp !== otp) return res.status(400).json({ success: false, error: 'Invalid OTP. Please try again.' });

  otpStore.delete(email);
  console.log(`✅ OTP verified for ${email}`);
  res.json({ success: true, message: 'Email verified successfully.' });
};

// ──── Resend OTP ────
export const resendOtp = async (req, res) => {
  const { email, name } = req.body;
  if (!email) return res.status(400).json({ success: false, error: 'Email is required.' });

  const otp = generateOtp();
  otpStore.set(email, { otp, expiresAt: Date.now() + 10 * 60 * 1000, name });

  try {
    await getTransporter().sendMail({
      from: `"Vivaha Wedding Platform" <${process.env.SMTP_USERNAME}>`,
      to: email,
      subject: '🔐 Your New Vivaha Verification Code',
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; padding: 32px; background: #FDF8F0; border-radius: 12px; text-align: center;">
          <h2 style="color: #8B1A2B;">New Verification Code</h2>
          <div style="background: #8B1A2B; display: inline-block; padding: 16px 40px; border-radius: 12px; margin: 16px 0;">
            <span style="font-family: monospace; font-size: 2rem; font-weight: 800; letter-spacing: 10px; color: #fff;">${otp}</span>
          </div>
          <p style="color: #7A7A7A; font-size: 0.85rem;">Expires in 10 minutes.</p>
        </div>
      `,
    });
    console.log(`📧 OTP re-sent to ${email}`);
    res.json({ success: true, message: 'New OTP sent to your email.' });
  } catch (err) {
    console.error('Resend failed:', err.message);
    res.status(500).json({ success: false, error: 'Failed to resend OTP.' });
  }
};
