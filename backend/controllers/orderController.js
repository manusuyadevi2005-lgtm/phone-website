const fs = require('fs');
const path = require('path');

const ordersFilePath = path.join(__dirname, '../data/orders.json');

const getOrders = () => {
  const data = fs.readFileSync(ordersFilePath);
  return JSON.parse(data);
};

const saveOrders = (orders) => {
  fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2));
};

exports.createOrder = (req, res) => {
  const orders = getOrders();
  const newOrder = {
    orderId: Date.now(),
    userId: req.user.id,
    ...req.body,
    status: 'Processing'
  };
  orders.push(newOrder);
  saveOrders(orders);
  res.status(201).json(newOrder);
};

exports.getAllOrders = (req, res) => {
  res.json(getOrders());
};
