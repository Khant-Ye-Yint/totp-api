// lib/totp.js
import crypto from 'crypto';

export function generateTOTP(secret, digits = 6, step = 30) {
  const time = Math.floor(Date.now() / 1000 / step);
  const buffer = Buffer.alloc(8);
  buffer.writeUInt32BE(0, 0);
  buffer.writeUInt32BE(time, 4);

  const hmac = crypto.createHmac('sha1', secret).update(buffer).digest();
  const offset = hmac[hmac.length - 1] & 0xf;
  const code = (
    (hmac.readUInt32BE(offset) & 0x7fffffff) %
    10 ** digits
  ).toString();

  return code.padStart(digits, '0');
}

export function verifyTOTP(secret, token, digits = 6, step = 30, window = 1) {
  const currentTime = Math.floor(Date.now() / 1000 / step);

  for (let errorWindow = -window; errorWindow <= window; errorWindow++) {
    const time = currentTime + errorWindow;
    const buffer = Buffer.alloc(8);
    buffer.writeUInt32BE(0, 0);
    buffer.writeUInt32BE(time, 4);

    const hmac = crypto.createHmac('sha1', secret).update(buffer).digest();
    const offset = hmac[hmac.length - 1] & 0xf;
    const code = (
      (hmac.readUInt32BE(offset) & 0x7fffffff) %
      10 ** digits
    ).toString();
    const otp = code.padStart(digits, '0');

    if (otp === token) return true;
  }
  return false;
}
