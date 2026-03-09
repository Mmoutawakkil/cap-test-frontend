import React, { useState } from 'react';
import {
  Typography,
  TextField,
  Button,
  Alert,
  Stack,
} from '@mui/material';
import { createOrder } from '../services/api';

export default function OrderForm({ onOrderCreated }) {
  const [customerName, setCustomerName] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (!customerName.trim() || !amount) {
      setError('Please fill in all fields.');
      return;
    }
    const parsed = parseFloat(amount);
    if (isNaN(parsed) || parsed <= 0) {
      setError('Amount must be a positive number.');
      return;
    }

    setLoading(true);
    try {
      const order = await createOrder({ customerName: customerName.trim(), amount: parsed });
      onOrderCreated(order);
      setCustomerName('');
      setAmount('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h6">Create Order</Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <TextField
        label="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        size="small"
      />
      <TextField
        label="Amount (€)"
        type="number"
        inputProps={{ min: 0, step: '0.01' }}
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        size="small"
      />
      <Button variant="contained" onClick={handleSubmit} disabled={loading}>
        {loading ? 'Creating…' : 'Create Order'}
      </Button>
    </Stack>
  );
}
