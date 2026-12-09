import React from 'react';
import {
  Box,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

/**
 * Print-only estimate/bill receipt for Vishu Automobiles (visible only under @media print).
 */
const BillPrintReceipt = ({ bill }) => {
  if (!bill) return null;

  const items = Array.isArray(bill.items) ? bill.items : [];
  const formattedDate = bill.createdAt
    ? new Date(bill.createdAt).toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
    : '—';

  return (
    <Box
      sx={{
        display: 'none',
        '@media print': {
          display: 'block',
          p: 3,
          bgcolor: '#ffffff',
          color: '#000000',
          fontFamily: '"Manrope", sans-serif',
        },
      }}
    >
      <Box sx={{ textAlign: 'center', mb: 2 }}>
        <Typography variant="h5" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700 }}>
          Vishu Automobiles
        </Typography>
        <Typography variant="caption" sx={{ letterSpacing: '1px', textTransform: 'uppercase' }}>
          Auto & Hardware • Estimate / Counter Bill
        </Typography>
      </Box>

      <Divider sx={{ borderColor: '#000000', mb: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
          <Typography variant="body2">
            <strong>Bill No:</strong> {bill.billNo}
          </Typography>
          <Typography variant="body2">
            <strong>Customer:</strong> {bill.customerName || 'Walk-in Customer'}
          </Typography>
          {bill.customerPhone && (
            <Typography variant="body2">
              <strong>Phone:</strong> +91 {bill.customerPhone}
            </Typography>
          )}
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.25 }}>
          <Typography variant="body2">
            <strong>Date:</strong> {formattedDate}
          </Typography>
          <Typography variant="body2">
            <strong>Payment:</strong> {bill.paymentMode || 'Cash'}
          </Typography>
        </Box>
      </Box>

      <Table size="small" sx={{ mb: 2 }}>
        <TableHead>
          <TableRow sx={{ '& th': { borderBottom: '1px solid #000', fontWeight: 700, py: 0.75 } }}>
            <TableCell>#</TableCell>
            <TableCell>Item</TableCell>
            <TableCell align="right">Qty</TableCell>
            <TableCell align="right">Rate (₹)</TableCell>
            <TableCell align="right">Total (₹)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item, idx) => (
            <TableRow key={`${item.itemName}-${idx}`} sx={{ '& td': { py: 0.75 } }}>
              <TableCell>{String(idx + 1).padStart(2, '0')}</TableCell>
              <TableCell>{item.itemName}</TableCell>
              <TableCell align="right">{item.qty}</TableCell>
              <TableCell align="right">₹{Number(item.rate ?? 0).toLocaleString('en-IN')}</TableCell>
              <TableCell align="right">
                ₹{Number(item.total ?? item.qty * item.rate).toLocaleString('en-IN')}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5, mb: 3 }}>
        <Typography variant="body2">
          Sub-total: <strong>₹{Number(bill.subTotal ?? 0).toLocaleString('en-IN')}</strong>
        </Typography>
        <Typography variant="body2">
          Discount: <strong>-₹{Number(bill.discount ?? 0).toLocaleString('en-IN')}</strong>
        </Typography>
        <Typography variant="h6" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, mt: 0.5 }}>
          Grand Total: ₹{Number(bill.grandTotal ?? 0).toLocaleString('en-IN')}
        </Typography>
      </Box>

      <Divider sx={{ borderColor: '#cbd5e1', mb: 1.5 }} />
      <Typography variant="caption" sx={{ display: 'block', textAlign: 'center' }}>
        Thank you for shopping at Vishu Automobiles!
      </Typography>
    </Box>
  );
};

export default BillPrintReceipt;
