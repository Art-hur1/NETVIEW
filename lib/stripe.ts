import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-01-27.ac' as any, // Using any to bypass strict version check for now
  typescript: true,
});
