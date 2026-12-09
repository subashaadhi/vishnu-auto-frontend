import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AppButton from '../Global/AppButton';

const CustomItemForm = ({ onClose, onAddCustomItem }) => {
  const [values, setValues] = useState({
    itemName: '',
    category: 'Custom Item',
    qty: '1',
    rate: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!values.itemName.trim()) nextErrors.itemName = 'Item name is required';
    if (values.qty === '' || Number(values.qty) < 1 || Number.isNaN(Number(values.qty))) {
      nextErrors.qty = 'Qty must be at least 1';
    }
    if (values.rate === '' || Number(values.rate) < 0 || Number.isNaN(Number(values.rate))) {
      nextErrors.rate = 'Enter a valid rate';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onAddCustomItem?.({
      itemName: values.itemName.trim(),
      category: values.category.trim() || 'Custom Item',
      qty: Math.floor(Number(values.qty)),
      rate: Number(values.rate),
    });
    onClose?.();
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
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
          sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, fontSize: '17px' }}
        >
          Add Custom Spare / Item
        </Typography>
        <IconButton size="small" onClick={onClose} aria-label="Close custom item modal">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ px: 3, py: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mt: 0.5 }}>
          <TextField
            label="Item Name"
            required
            fullWidth
            size="small"
            value={values.itemName}
            onChange={handleChange('itemName')}
            error={Boolean(errors.itemName)}
            helperText={errors.itemName}
            sx={{ flex: 1 }}
          />
          <TextField
            label="Category"
            fullWidth
            size="small"
            value={values.category}
            onChange={handleChange('category')}
            sx={{ flex: 1 }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <TextField
            label="Qty"
            type="number"
            required
            fullWidth
            size="small"
            value={values.qty}
            onChange={handleChange('qty')}
            error={Boolean(errors.qty)}
            helperText={errors.qty}
            slotProps={{ htmlInput: { min: 1, step: 1 } }}
            sx={{ flex: 1 }}
          />
          <TextField
            label="Rate"
            type="number"
            required
            fullWidth
            size="small"
            value={values.rate}
            onChange={handleChange('rate')}
            error={Boolean(errors.rate)}
            helperText={errors.rate}
            slotProps={{
              htmlInput: { min: 0, step: 'any' },
              input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> },
            }}
            sx={{ flex: 1 }}
          />
        </Box>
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
          onClick={onClose}
          sx={{ bgcolor: '#f3f4f5', color: 'text.primary', '&:hover': { bgcolor: '#e7e8e9' } }}
        />
        <AppButton type="submit" text="Add to Bill" color="primary" />
      </DialogActions>
    </Box>
  );
};

/**
 * Reusable modal dialog for adding custom non-inventory bill items.
 */
const CustomSpareModal = ({ open = false, onClose, onAddCustomItem }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{ paper: { sx: { borderRadius: '12px' } } }}
    >
      <CustomItemForm
        key={String(open)}
        onClose={onClose}
        onAddCustomItem={onAddCustomItem}
      />
    </Dialog>
  );
};

export default CustomSpareModal;
