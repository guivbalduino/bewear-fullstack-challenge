import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getProducts = async (params = {}) => {
  const response = await API.get('/products', { params });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await API.get(`/products/${id}`);
  return response.data;
};

export const getCollections = async () => {
  const response = await API.get('/collections');
  return response.data;
};

export const getCart = async () => {
  const response = await API.get('/cart');
  return response.data;
};

export const addToCart = async (item) => {
  const response = await API.post('/cart', item);
  return response.data;
};

export const updateCartItem = async (id, quantity) => {
  const response = await API.put(`/cart/${id}`, { quantity });
  return response.data;
};

export const deleteCartItem = async (id) => {
  const response = await API.delete(`/cart/${id}`);
  return response.data;
};

export const clearCart = async () => {
  const response = await API.post('/cart/clear');
  return response.data;
};

export const getOrders = async () => {
  const response = await API.get('/orders');
  return response.data;
};

export const createOrder = async (orderData) => {
  const response = await API.post('/orders', orderData);
  return response.data;
};

export default API;
