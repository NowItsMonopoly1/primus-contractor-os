import Stripe from 'stripe';
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', { apiVersion: '2024-06-20' });
export const PRODUCTS = {
  ANALYST_28: process.env.STRIPE_PRICE_ANALYST_28 || '',
  QUANT_249: process.env.STRIPE_PRICE_QUANT_249 || '',
  ENTERPRISE_CUSTOM: process.env.STRIPE_PRICE_ENTERPRISE || ''
};
