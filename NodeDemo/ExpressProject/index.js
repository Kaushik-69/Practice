const express = require('express');
const router = express.Router();


router.get('/contact', (req, res) => {
    res.send('<h1>Welcome to the Contact page</h1>');
});

router.get('/product', (req, res) => {
    res.send('<h2>Welcome to the Product page</h2>');
});

router.get('/about', (req, res) => {
    res.send('<h3>Welcome to the About page</h3>');
});

// Export the router
module.exports = router;