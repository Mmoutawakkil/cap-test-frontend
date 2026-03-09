import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

const api = axios.create({ baseURL: BASE_URL });

export const createOrder = (data) =>
  api.post('/orders', data).then((r) => r.data);

export const getAllOrders = () =>
  api.get('/orders').then((r) => r.data);

export const getOrder = (id) =>
  api.get(`/orders/${id}`).then((r) => r.data);

export const createPaymentPlan = (orderId, paymentOption) =>
  api.post(`/orders/${orderId}/payment-plan`, { paymentOption }).then((r) => r.data);

export const getPaymentPlan = (orderId) =>
  api.get(`/orders/${orderId}/payment-plan`).then((r) => r.data);
