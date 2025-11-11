// app/api/verify/route.js
import { verifyTOTP } from '@/lib/totp';

const secret = process.env.TOTP_SECRET || 'MYSECRETKEY';

export async function POST(req) {
  const { token } = await req.json();

  const isValid = verifyTOTP(secret, token);
  return Response.json({ valid: isValid });
}
