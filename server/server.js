const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 5000;
const DUMMY_API = 'https://dummyjson.com/products';

app.use(cors());
app.use(express.json());

// In-memory cart storage (no database)
let cart = [];

// Search products (must stay before /products/:id)
app.get('/products/search', async (req, res) => {
  try {
    const query = req.query.q || '';
    const response = await axios.get(`${DUMMY_API}/search?q=${encodeURIComponent(query)}`);
    res.json(response.data.products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search products' });
  }
});

// Get all products
app.get('/products', async (req, res) => {
  try {
    const response = await axios.get(DUMMY_API);
    res.json(response.data.products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get product by ID
app.get('/products/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${DUMMY_API}/${id}`);
    res.json(response.data);
  } catch (error) {
    res.status(404).json({ error: 'Product not found' });
  }
});

// Cart summary (must stay before /cart/:id)
app.get('/cart/summary', (req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  res.json({
    totalItems,
    totalPrice: Number(totalPrice.toFixed(2))
  });
});

// Show cart
app.get('/cart', (req, res) => {
  res.json(cart);
});

// Add item to cart
app.post('/cart', async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) {
      return res.status(400).json({ error: 'productId is required' });
    }

    const existingItem = cart.find((item) => item.id === Number(productId));
    if (existingItem) {
      existingItem.quantity += Number(quantity);
      return res.status(200).json(existingItem);
    }

    const response = await axios.get(`${DUMMY_API}/${productId}`);
    const product = response.data;

    const newItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: Number(quantity)
    };

    cart.push(newItem);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// Update item quantity
app.put('/cart/:id', (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  const item = cart.find((item) => item.id === Number(id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  if (Number(quantity) <= 0) {
    cart = cart.filter((i) => i.id !== Number(id));
    return res.json({ message: 'Item removed from cart', cart });
  }

  item.quantity = Number(quantity);
  res.json(item);
});

// Delete single item from cart
app.delete('/cart/:id', (req, res) => {
  const { id } = req.params;
  const initialLength = cart.length;
  cart = cart.filter((item) => item.id !== Number(id));

  if (cart.length === initialLength) {
    return res.status(404).json({ error: 'Item not found in cart' });
  }

  res.json({ message: 'Item removed', cart });
});

// Clear cart (handles /cart and /cart/)
app.delete('/cart', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared successfully', cart });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
