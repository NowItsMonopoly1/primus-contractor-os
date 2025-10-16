import Stripe from 'stripe';

// Initialize without hard-coding apiVersion to avoid TS union mismatches.
// Stripe will use the account's default API version.
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '');

export const PRODUCTS = {
  ANALYST_28: process.env.STRIPE_PRICE_ANALYST_28 || '',
  QUANT_249: process.env.STRIPE_PRICE_QUANT_249 || '',
  ENTERPRISE_CUSTOM: process.env.STRIPE_PRICE_ENTERPRISE || ''
};
