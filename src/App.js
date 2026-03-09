import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Divider,
  Stack,
  Button,
  Alert,
} from '@mui/material';

import OrderForm      from './components/OrderForm';
import OrderList      from './components/OrderList';
import PaymentOptions from './components/PaymentOptions';
import PaymentSchedule from './components/PaymentSchedule';
import { getAllOrders } from './services/api';

export default function App() {
  const [orders, setOrders]         = useState([]);
  const [view, setView]             = useState('list');
  const [activeOrder, setActiveOrder] = useState(null);
  const [activePlan, setActivePlan]   = useState(null);
  const [fetchError, setFetchError]   = useState('');

  const loadOrders = useCallback(async () => {
    try {
      const data = await getAllOrders();
      setOrders(data);
      setFetchError('');
    } catch {
      setFetchError('Could not load orders.');
    }
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleOrderCreated = async (order) => {
    await loadOrders();

    if (order.eligibleForInstallments) {
      setActiveOrder(order);
      setView('select');
    }
  };

  const handleSelectOrder = (order) => {
    setActiveOrder(order);
    if (order.paymentPlan) {
      setActivePlan(order.paymentPlan);
      setView('schedule');
    } else {
      setView('select');
    }
  };

  const handlePlanCreated = async (plan) => {
    setActivePlan(plan);
    setView('schedule');
    await loadOrders();
  };

  const handleBack = () => {
    setView('list');
    setActiveOrder(null);
    setActivePlan(null);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Test Capgemini
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {fetchError && <Alert severity="warning" sx={{ mb: 2 }}>{fetchError}</Alert>}

      {view === 'list' && (
        <Stack spacing={4}>
          <OrderForm onOrderCreated={handleOrderCreated} />
          <Divider />
          <OrderList orders={orders} onSelectOrder={handleSelectOrder} />
        </Stack>
      )}

      {view === 'select' && activeOrder && (
        <Stack spacing={2}>
          <Button onClick={handleBack}>← Back to orders</Button>
          <PaymentOptions order={activeOrder} onPlanCreated={handlePlanCreated} />
        </Stack>
      )}

      {view === 'schedule' && activePlan && (
        <Stack spacing={2}>
          <Button onClick={handleBack}>← Back to orders</Button>
          <PaymentSchedule plan={activePlan} />
        </Stack>
      )}
    </Container>
  );
}
