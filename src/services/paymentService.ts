import Stripe from 'stripe';

class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe('your-stripe-secret-key', {
      apiVersion: '2022-08-01'
    });
  }

  public async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount,
        currency
      });
      return paymentIntent;
    } catch (error) {
      console.error('Stripe payment intent error:', error);
      throw error;
    }
  }

  public async handleWebhook(req: any, res: any) {
    const sig = req.headers['stripe-signature'];
    const endpointSecret = 'your-webhook-secret';

    let event;

    try {
      event = this.stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
    } catch (err) {
      console.error('Webhook signature verification failed.', err.message);
      return res.sendStatus(400);
    }

    switch (event.type) {
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object;
        console.log('PaymentIntent was successful:', paymentIntent);
        break;
      default:
        console.warn(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  }
}

export default new PaymentService();