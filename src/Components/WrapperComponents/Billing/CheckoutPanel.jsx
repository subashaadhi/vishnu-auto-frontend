import React from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import PrintIcon from '@mui/icons-material/Print';
import AppButton from '../../SpecifiedComponents/Global/AppButton';
import BillTotalsBox from '../../SpecifiedComponents/Billing/BillTotalsBox';
import PaymentModeSelector from '../../SpecifiedComponents/Billing/PaymentModeSelector';

/**
 * Pure controlled right-side summary and checkout card for POS billing.
 */
const CheckoutPanel = ({
  customerName = '',
  onCustomerNameChange,
  customerPhone = '',
  onCustomerPhoneChange,
  subTotal = 0,
  discount = 0,
  onDiscountChange,
  grandTotal = 0,
  paymentMode = 'Cash',
  onPaymentModeChange,
  saving = false,
  disabled = false,
  onSaveAndPrint,
  onWhatsAppBill,
  onClearClick,
}) => {
  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e1e3e4',
        p: 2.5,
        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <Typography
        variant="h6"
        sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: '17px', color: 'text.primary' }}
      >
        Bill Summary & Checkout
      </Typography>

      <TextField
        size="small"
        fullWidth
        label="Customer Name (Optional)"
        placeholder="Walk-in Customer"
        value={customerName}
        onChange={(e) => onCustomerNameChange?.(e.target.value)}
      />

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography
            variant="caption"
            sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, color: 'text.secondary', fontSize: '12px' }}
          >
            Phone Number
          </Typography>

          <Button
            size="small"
            variant="text"
            disabled={disabled}
            onClick={onWhatsAppBill}
            startIcon={<ChatIcon sx={{ fontSize: '14px !important' }} />}
            sx={{
              color: '#16a34a',
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 700,
              fontSize: '12px',
              textTransform: 'none',
              p: 0,
              minWidth: 'auto',
              '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
            }}
          >
            WhatsApp Bill
          </Button>
        </Box>

        <TextField
          size="small"
          fullWidth
          placeholder="10-digit mobile number"
          value={customerPhone}
          onChange={(e) => onCustomerPhoneChange?.(e.target.value)}
          slotProps={{
            input: {
              startAdornment: <InputAdornment position="start">+91</InputAdornment>,
            },
          }}
        />
      </Box>

      <Divider />

      <BillTotalsBox
        subTotal={subTotal}
        discount={discount}
        onDiscountChange={onDiscountChange}
        grandTotal={grandTotal}
      />

      <PaymentModeSelector value={paymentMode} onChange={onPaymentModeChange} />

      <AppButton
        fullWidth
        color="primary"
        disabled={disabled || saving}
        onClick={onSaveAndPrint}
        icon={
          saving ? (
            <CircularProgress size={16} color="inherit" />
          ) : (
            <PrintIcon sx={{ fontSize: '18px !important' }} />
          )
        }
        text={saving ? 'Saving Bill...' : 'Save & Print Estimate'}
        sx={{ py: 1.25, fontSize: '14px' }}
      />

      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button
          size="small"
          variant="text"
          color="error"
          disabled={disabled || saving}
          onClick={onClearClick}
          sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, fontSize: '13px', textTransform: 'none' }}
        >
          Clear Bill
        </Button>
      </Box>

      <Typography
        variant="caption"
        sx={{ textAlign: 'center', fontFamily: '"Manrope", sans-serif', fontSize: '11.5px', color: 'text.secondary' }}
      >
        Press F2 for New Bill • Enter to Print
      </Typography>
    </Box>
  );
};

export default CheckoutPanel;
