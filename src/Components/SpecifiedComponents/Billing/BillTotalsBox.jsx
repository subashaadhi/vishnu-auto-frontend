import React from 'react';
import { Box, InputAdornment, TextField, Typography } from '@mui/material';

/**
 * Displays bill sub-total, flat discount input, and grand total highlight card.
 */
const BillTotalsBox = ({
  subTotal = 0,
  discount = 0,
  onDiscountChange,
  grandTotal = 0,
}) => {
  const handleDiscountInput = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onDiscountChange?.(0);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      onDiscountChange?.(Math.max(0, parsed));
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary', fontWeight: 500 }}
          >
            Sub-total
          </Typography>
          <Typography
            variant="body2"
            sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700, color: 'text.primary' }}
          >
            ₹{Number(subTotal ?? 0).toLocaleString('en-IN')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary', fontWeight: 500 }}
          >
            Flat Discount
          </Typography>
          <TextField
            size="small"
            type="number"
            value={discount}
            onChange={handleDiscountInput}
            slotProps={{
              htmlInput: {
                min: 0,
                step: 'any',
                'aria-label': 'Flat discount',
                style: {
                  textAlign: 'right',
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 600,
                },
              },
              input: {
                startAdornment: <InputAdornment position="start">-₹</InputAdornment>,
              },
            }}
            sx={{ width: '130px' }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          bgcolor: '#f0fdf4',
          border: '1px solid #bbf7d0',
          borderRadius: '10px',
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Sora", sans-serif',
              fontWeight: 700,
              fontSize: '12px',
              letterSpacing: '0.5px',
              color: '#166534',
            }}
          >
            GRAND TOTAL
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              fontSize: '11px',
              color: 'text.secondary',
            }}
          >
            Inclusive of all taxes
          </Typography>
        </Box>

        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 700,
            fontSize: '24px',
            color: '#22c55e',
          }}
        >
          ₹{Number(grandTotal ?? 0).toLocaleString('en-IN')}
        </Typography>
      </Box>
    </Box>
  );
};

export default BillTotalsBox;
