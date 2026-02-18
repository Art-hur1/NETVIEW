import { headers } from 'next/headers';
import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@/lib/supabase/server';

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get('stripe-signature') as string;

  let event;

  try {
    if (!signature || !endpointSecret) {
      throw new Error('Missing stripe-signature or endpoint secret');
    }
    event = stripe.webhooks.constructEvent(body, signature, endpointSecret);
  } catch (err: any) {
    console.error(`Webhook Error: ${err.message}`);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }

  // Handle the event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any;
    const { userId, type } = session.metadata;

    if (type === 'add-funds' && userId) {
      const amount = session.amount_total / 100; // Convert cents to dollars
      
      const supabase = await createClient();
      
      if (!supabase) {
        console.error('Supabase client initialization failed in webhook');
        return NextResponse.json({ error: 'Configuration error' }, { status: 500 });
      }
      
      // Insert transaction into database
      const { error } = await supabase
        .from('transactions')
        .insert({
          user_id: userId,
          amount: amount,
          type: 'credit', 
          status: 'completed',
          description: `Wallet top-up via Stripe`,
          payment_intent_id: session.payment_intent,
        });

      if (error) {
        console.error('Database insertion error:', error);
        return NextResponse.json({ error: 'Database error' }, { status: 500 });
      }
    }
  }

  return NextResponse.json({ received: true });
}
