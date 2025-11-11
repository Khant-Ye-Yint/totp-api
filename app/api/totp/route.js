// app/api/totp/route.js
import { generateTOTP } from '@/lib/totp';

const secret = process.env.TOTP_SECRET || 'MYSECRETKEY';

export async function GET() {
  const otp = generateTOTP(secret);
  return Response.json({ otp });
}
