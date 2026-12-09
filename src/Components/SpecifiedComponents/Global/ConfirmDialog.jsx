import React from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AppButton from './AppButton';

/**
 * Reusable confirmation modal dialog atom.
 */
const ConfirmDialog = ({
  open = false,
  title = 'Confirm Action',
  message = '',
  confirmText = 'Confirm',
  confirmColor = 'error',
  loading = false,
  onCancel,
  onConfirm,
}) => {
  return (
    <Dialog
      open={open}
      onClose={() => !loading && onCancel?.()}
      fullWidth
      maxWidth="xs"
      slotProps={{
        paper: {
          sx: { borderRadius: '12px' },
        },
      }}
    >
      <DialogTitle
        component="div"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 3,
          py: 2,
          borderBottom: '1px solid #e1e3e4',
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 700,
            fontSize: '18px',
            color: 'text.primary',
          }}
        >
          {title}
        </Typography>
        <IconButton
          size="small"
          disabled={loading}
          aria-label="Close confirmation dialog"
          onClick={onCancel}
          sx={{
            color: 'text.secondary',
            borderRadius: '8px',
            '&:hover': { bgcolor: '#f3f4f5', color: 'text.primary' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 2.5 }}>
        <Typography
          variant="body2"
          sx={{
            fontFamily: '"Manrope", sans-serif',
            color: 'text.secondary',
            mt: 0.5,
          }}
        >
          {message}
        </Typography>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          py: 2,
          borderTop: '1px solid #e1e3e4',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 1.5,
        }}
      >
        <AppButton
          text="Cancel"
          variant="text"
          color="secondary"
          disabled={loading}
          onClick={onCancel}
          sx={{
            bgcolor: '#f3f4f5',
            color: 'text.primary',
            '&:hover': { bgcolor: '#e7e8e9' },
          }}
        />
        <AppButton
          text={loading ? 'Processing...' : confirmText}
          color={confirmColor}
          disabled={loading}
          onClick={onConfirm}
        />
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
