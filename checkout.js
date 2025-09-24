require('dotenv').config();
const express = require('express');
const stripe = require('stripe')//(process.env.STRIPE_SECRET_KEY); //STRIPE_SECRET_KEY to be added in .env

const app = express();
app.set('view engine', 'ejs');
app.get('/', (req, res) => {
  res.render('checkout.ejs');
});
app.post('/checkout', async (req, res) => {
    const session = await stripe.checkout.sessions.create({
        line_items: [{  price_data: {
            currency: 'usd',
            product_data: {
                name: 'Nodejs express book',
             },
            unit_amount: 50*100,
        },quantity: 1
    }
],
        mode: 'payment',
        success_url: `${process.env.BASE_URL}/success`,
        cancel_url: `${process.env.BASE_URL}/cancel`,
    });
    res.redirect(session.url);
});

app.get('/success', (req, res) => {
  res.send('Payment Successful');
});

app.get('/cancel', (req, res) => {
  res.send('Payment Cancelled');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});