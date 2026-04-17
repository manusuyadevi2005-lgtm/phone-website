const fs = require('fs');
const path = require('path');

const productsFilePath = path.join(__dirname, '../data/products.json');

const getProducts = () => {
  const data = fs.readFileSync(productsFilePath);
  return JSON.parse(data);
};

const saveProducts = (products) => {
  fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2));
};

exports.getAllProducts = (req, res) => {
  res.json(getProducts());
};

exports.createProduct = (req, res) => {
  const products = getProducts();
  const newProduct = { id: Date.now(), ...req.body };
  products.push(newProduct);
  saveProducts(products);
  res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {
  let products = getProducts();
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Product not found' });

  products[index] = { ...products[index], ...req.body };
  saveProducts(products);
  res.json(products[index]);
};

exports.deleteProduct = (req, res) => {
  let products = getProducts();
  products = products.filter(p => p.id !== parseInt(req.params.id));
  saveProducts(products);
  res.json({ message: 'Product deleted' });
};
