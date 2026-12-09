import React from 'react';
import {
  Box,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import PrintOutlinedIcon from '@mui/icons-material/PrintOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import PaginationBar from '../../SpecifiedComponents/Global/PaginationBar';
import StatusBadge from '../../SpecifiedComponents/Global/StatusBadge';

const formatBillDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Displays paginated sales bills with view and reprint actions.
 */
const SalesTable = ({
  bills = [],
  loading = false,
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
  onViewBill,
  onPrintBill,
}) => {
  const safeBills = Array.isArray(bills) ? bills : [];

  return (
    <Box sx={{ bgcolor: '#ffffff', borderRadius: '12px', p: 3, boxShadow: '0 1px 2px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TableContainer>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
            <CircularProgress size={30} />
          </Box>
        ) : safeBills.length === 0 ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, color: 'text.secondary' }}>
              No bills found.
            </Typography>
          </Box>
        ) : (
          <Table sx={{ minWidth: 720 }}>
            <TableHead>
              <TableRow
                sx={{
                  '& th': { borderBottom: '1px solid #e1e3e4', color: 'text.secondary', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, fontFamily: '"Manrope", sans-serif', py: 1.5 },
                }}
              >
                <TableCell>Bill #</TableCell>
                <TableCell>Date &amp; Time</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell align="center">Items</TableCell>
                <TableCell align="center">Payment</TableCell>
                <TableCell align="right">Grand Total</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {safeBills.map((bill, index) => {
                const itemsCount = Array.isArray(bill.items) ? bill.items.length : 0;
                const paymentMode = bill.paymentMode || 'Cash';
                const isUpi = paymentMode.toLowerCase().includes('upi');

                return (
                  <TableRow key={bill._id ?? bill.billNo ?? index} sx={{ '&:hover': { bgcolor: '#f8f9fa' }, '& td': { borderBottom: '1px solid #f3f4f5', py: 2 } }}>
                    <TableCell>
                      <Typography variant="subtitle2" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: 'text.primary' }}>
                        {bill.billNo || bill.billNumber || '—'}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary', fontSize: '13px' }}>
                        {formatBillDate(bill.createdAt)}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                        <Typography variant="subtitle2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, color: 'text.primary' }}>
                          {bill.customerName || 'Walk-in Customer'}
                        </Typography>
                        {bill.customerPhone && (
                          <Typography variant="caption" sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary' }}>
                            +91 {bill.customerPhone}
                          </Typography>
                        )}
                      </Box>
                    </TableCell>

                    <TableCell align="center">
                      <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, color: 'text.secondary' }}>
                        {itemsCount} {itemsCount === 1 ? 'item' : 'items'}
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <StatusBadge text={paymentMode} type={isUpi ? 'info' : 'primary'} />
                    </TableCell>

                    <TableCell align="right">
                      <Typography variant="subtitle2" sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: 'text.primary' }}>
                        ₹{Number(bill.grandTotal ?? 0).toLocaleString('en-IN')}
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.75 }}>
                        <Tooltip title="View bill">
                          <IconButton size="small" aria-label={`View bill ${bill.billNo || ''}`} onClick={() => onViewBill?.(bill)} sx={{ color: '#003ea8', bgcolor: '#dbe1ff', borderRadius: '8px', '&:hover': { bgcolor: '#c7d2fe' } }}>
                            <VisibilityOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Reprint receipt">
                          <IconButton size="small" aria-label={`Reprint bill ${bill.billNo || ''}`} onClick={() => onPrintBill?.(bill)} sx={{ color: '#166534', bgcolor: '#dcfce7', borderRadius: '8px', '&:hover': { bgcolor: '#bbf7d0' } }}>
                            <PrintOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      <Box sx={{ borderTop: '1px solid #f3f4f5' }}>
        <PaginationBar currentPage={currentPage} totalPages={totalPages} totalItems={totalItems} itemsPerPage={itemsPerPage} onPageChange={onPageChange} />
      </Box>
    </Box>
  );
};

export default SalesTable;
