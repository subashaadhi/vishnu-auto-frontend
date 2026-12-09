import React from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import QrCode2Icon from '@mui/icons-material/QrCode2';

const PAYMENT_OPTIONS = [
  { value: 'Cash', label: 'Cash', Icon: PaymentsOutlinedIcon },
  { value: 'UPI/QR', label: 'UPI / QR', Icon: QrCode2Icon },
];

/**
 * Pure controlled Flexbox toggle atom for Cash and UPI/QR payment modes.
 */
const PaymentModeSelector = ({ value = 'Cash', onChange }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography
        variant="caption"
        sx={{
          fontFamily: '"Manrope", sans-serif',
          fontWeight: 600,
          color: 'text.secondary',
          fontSize: '12px',
        }}
      >
        Payment Mode
      </Typography>

      <Box sx={{ display: 'flex', gap: 1.5 }}>
        {PAYMENT_OPTIONS.map(({ value: optionValue, label, Icon }) => {
          const isActive = value === optionValue;
          return (
            <ButtonBase
              key={optionValue}
              onClick={() => onChange?.(optionValue)}
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                py: 1.25,
                px: 1.5,
                borderRadius: '8px',
                border: isActive ? '1.5px solid #22c55e' : '1px solid #e1e3e4',
                bgcolor: isActive ? '#f0fdf4' : '#ffffff',
                color: isActive ? '#166534' : 'text.primary',
                transition: 'all 0.15s ease-in-out',
                '&:hover': {
                  borderColor: isActive ? '#22c55e' : '#94a3b8',
                },
              }}
            >
              <Icon sx={{ fontSize: '18px' }} />
              <Typography
                variant="body2"
                sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: '13px' }}
              >
                {label}
              </Typography>
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
};

export default PaymentModeSelector;
