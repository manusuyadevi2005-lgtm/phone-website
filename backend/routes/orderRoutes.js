const express = require('express');
const { createOrder, getAllOrders } = require('../controllers/orderController');
const { auth, admin } = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, createOrder);
router.get('/', auth, admin, getAllOrders);

module.exports = router;
