import React from 'react';
import {
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Stack,
  Divider,
} from '@mui/material';

export default function PaymentSchedule({ plan }) {
  return (
    <Stack spacing={2}>
      <Typography variant="h6">Payment Schedule</Typography>

      <Typography variant="body2">
        <strong>Option:</strong> {plan.paymentOptionLabel}
      </Typography>
      <Typography variant="body2">
        <strong>Original amount:</strong> €{plan.originalAmount.toFixed(2)}
      </Typography>
      <Typography variant="body2">
        <strong>Fee:</strong> €{plan.feeAmount.toFixed(2)}
      </Typography>
      <Typography variant="body2">
        <strong>Total payable:</strong> €{plan.totalAmount.toFixed(2)}
      </Typography>

      <Divider />

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Amount (€)</TableCell>
            <TableCell>Due Date</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {plan.installments.map((inst) => (
            <TableRow key={inst.installmentNumber}>
              <TableCell>{inst.installmentNumber}</TableCell>
              <TableCell>{inst.amount.toFixed(2)}</TableCell>
              <TableCell>{inst.dueDate}</TableCell>
              <TableCell>{inst.paid ? 'Paid' : 'Pending'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}
