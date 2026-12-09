import React from 'react';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import CloseIcon from '@mui/icons-material/Close';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import AppButton from '../../SpecifiedComponents/Global/AppButton';
import StatusBadge from '../../SpecifiedComponents/Global/StatusBadge';

/**
 * Modal displaying itemized details and actions for a saved bill.
 */
const BillDetailModal = ({
  open = false,
  bill = null,
  onClose,
  onPrint,
  onWhatsAppShare,
}) => {
  if (!bill) return null;

  const items = Array.isArray(bill.items) ? bill.items : [];
  const paymentMode = bill.paymentMode || 'Cash';
  const isUpi = paymentMode.toLowerCase().includes('upi');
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
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" slotProps={{ paper: { sx: { borderRadius: '12px' } } }}>
      <DialogTitle
        component="div"
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderBottom: '1px solid #e1e3e4' }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Typography variant="h6" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: '18px' }}>
            Bill {bill.billNo || bill.billNumber || ''}
          </Typography>
          <StatusBadge text={paymentMode} type={isUpi ? 'info' : 'primary'} />
        </Box>

        <IconButton size="small" onClick={onClose} aria-label="Close bill details">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 1.5, bgcolor: '#f8fafc', p: 2, borderRadius: '10px', border: '1px solid #e1e3e4' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
            <Typography variant="caption" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary', fontWeight: 600 }}>
              Customer
            </Typography>
            <Typography variant="subtitle2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700 }}>
              {bill.customerName || 'Walk-in Customer'}
            </Typography>
            {bill.customerPhone && (
              <Typography variant="caption" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary' }}>
                +91 {bill.customerPhone}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { sm: 'flex-end' }, gap: 0.25 }}>
            <Typography variant="caption" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary', fontWeight: 600 }}>
              Date &amp; Time
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600 }}>
              {formattedDate}
            </Typography>
          </Box>
        </Box>

        <TableContainer sx={{ border: '1px solid #e1e3e4', borderRadius: '10px' }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: '#f8fafc', '& th': { fontFamily: '"Manrope", sans-serif', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'text.secondary', py: 1.25 } }}>
                <TableCell>Item</TableCell>
                <TableCell align="right">Qty</TableCell>
                <TableCell align="right">Rate</TableCell>
                <TableCell align="right">Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item, idx) => (
                <TableRow key={item._id ?? `${item.itemName}-${idx}`} sx={{ '& td': { fontFamily: '"Manrope", sans-serif', py: 1.25 } }}>
                  <TableCell sx={{ fontWeight: 600 }}>{item.itemName}</TableCell>
                  <TableCell align="right">{item.qty}</TableCell>
                  <TableCell align="right">₹{Number(item.rate ?? 0).toLocaleString('en-IN')}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 700 }}>
                    ₹{Number(item.total ?? item.qty * item.rate).toLocaleString('en-IN')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Divider />

        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 0.5 }}>
          <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary' }}>
            Sub-total: <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>₹{Number(bill.subTotal ?? 0).toLocaleString('en-IN')}</Box>
          </Typography>
          <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary' }}>
            Discount: <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>-₹{Number(bill.discount ?? 0).toLocaleString('en-IN')}</Box>
          </Typography>
          <Typography variant="h6" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: 'primary.main', mt: 0.5 }}>
            Grand Total: ₹{Number(bill.grandTotal ?? 0).toLocaleString('en-IN')}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, borderTop: '1px solid #e1e3e4', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <AppButton
          text="WhatsApp Bill"
          icon={ChatIcon}
          color="secondary"
          onClick={() => onWhatsAppShare?.(bill)}
          sx={{ bgcolor: '#dcfce7', color: '#166534', '&:hover': { bgcolor: '#bbf7d0' } }}
        />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <AppButton
            text="Close"
            variant="text"
            color="secondary"
            onClick={onClose}
            sx={{ bgcolor: '#f3f4f5', color: 'text.primary', '&:hover': { bgcolor: '#e7e8e9' } }}
          />
          <AppButton
            text="Print Receipt"
            icon={PrintOutlinedIcon}
            color="primary"
            onClick={() => onPrint?.(bill)}
          />
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default BillDetailModal;
