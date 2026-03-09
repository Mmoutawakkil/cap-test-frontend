import React, { useState } from 'react';
import {
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Alert,
  Stack,
} from '@mui/material';
import { createPaymentPlan } from '../services/api';

const OPTIONS = [
  { value: 'THREE_INSTALLMENTS', label: '3 installments – no fees' },
  { value: 'FOUR_INSTALLMENTS',  label: '4 installments – 5% fee applied' },
  { value: 'BANK_TRANSFER',      label: 'Bank transfer – +1 € fixed fee' },
];

export default function PaymentOptions({ order, onPlanCreated }) {
  const [selected, setSelected] = useState('THREE_INSTALLMENTS');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const plan = await createPaymentPlan(order.id, selected);
      onPlanCreated(plan);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create payment plan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack spacing={2}>
      <Typography variant="h6">Choose a Payment Option</Typography>
      <Typography variant="body2">
        Order <strong>#{order.id}</strong> — {order.customerName} —{' '}
        <strong>€{order.amount.toFixed(2)}</strong>
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <RadioGroup value={selected} onChange={(e) => setSelected(e.target.value)}>
        {OPTIONS.map((opt) => (
          <FormControlLabel
            key={opt.value}
            value={opt.value}
            control={<Radio />}
            label={opt.label}
          />
        ))}
      </RadioGroup>

      <Button variant="contained" onClick={handleSubmit} disabled={loading}>
        {loading ? 'Submitting…' : 'Confirm Payment Option'}
      </Button>
    </Stack>
  );
}
