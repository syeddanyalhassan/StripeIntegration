require('dotenv').config();
const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); //STRIPE_SECRET_KEY=sk_test_51S0TyX0kOIfEU4FjR8hCj9smA7AGWra98asi91B3C0FoYC46RxYqYj6SMp5zTNuFMhU0CPxRi1weABNNQ6P0fF8600x7NAaJGl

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