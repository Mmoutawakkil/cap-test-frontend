import React from 'react';
import {
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Stack,
} from '@mui/material';

export default function OrderList({ orders, onSelectOrder }) {
  if (orders.length === 0) {
    return <Typography variant="body2">No orders yet.</Typography>;
  }

  return (
    <Stack spacing={1}>
      <Typography variant="h6">Orders</Typography>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Amount (€)</TableCell>
            <TableCell>Eligible</TableCell>
            <TableCell>Plan</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>{order.id}</TableCell>
              <TableCell>{order.customerName}</TableCell>
              <TableCell>{order.amount.toFixed(2)}</TableCell>
              <TableCell>{order.eligibleForInstallments ? 'Yes' : 'No'}</TableCell>
              <TableCell>{order.paymentPlan ? order.paymentPlan.paymentOptionLabel : '—'}</TableCell>
              <TableCell>
                {order.eligibleForInstallments && !order.paymentPlan && (
                  <Button size="small" onClick={() => onSelectOrder(order)}>
                    Choose Plan
                  </Button>
                )}
                {order.paymentPlan && (
                  <Button size="small" onClick={() => onSelectOrder(order)}>
                    View Schedule
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}
