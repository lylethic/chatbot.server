export function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Missing JWT_SECRET environment variable');
    }
    // development fallback
    console.warn('JWT_SECRET not set, using insecure development fallback');
    return 'dev-secret';
  }
  return secret;
}

export default getJwtSecret;
