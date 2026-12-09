import React, { useState } from 'react';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AppButton from '../../SpecifiedComponents/Global/AppButton';

const DEFAULT_CATEGORIES = [
  'Braking System',
  'Lubricants & Fluids',
  'Engine Spares',
  'Hardware & Tools',
  'Electrical & Batteries',
];

const buildInitialValues = (initialData) => ({
  itemName: initialData?.itemName ?? '',
  category: initialData?.category ?? '',
  stockQty:
    initialData?.stockQty !== undefined && initialData?.stockQty !== null
      ? String(initialData.stockQty)
      : '0',
  lowStockAlert:
    initialData?.lowStockAlert !== undefined && initialData?.lowStockAlert !== null
      ? String(initialData.lowStockAlert)
      : '5',
  sellingPrice:
    initialData?.sellingPrice !== undefined && initialData?.sellingPrice !== null
      ? String(initialData.sellingPrice)
      : '',
});

const SpareFormContent = ({ initialData, onClose, onSubmit, submitting }) => {
  const isEditMode = Boolean(initialData?._id);
  const [values, setValues] = useState(() => buildInitialValues(initialData));
  const [errors, setErrors] = useState({});

  const categoryOptions =
    values.category && !DEFAULT_CATEGORIES.includes(values.category)
      ? [values.category, ...DEFAULT_CATEGORIES]
      : DEFAULT_CATEGORIES;

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!values.itemName.trim()) {
      nextErrors.itemName = 'Item name is required';
    }
    if (!values.category.trim()) {
      nextErrors.category = 'Category is required';
    }
    if (values.stockQty === '' || Number.isNaN(Number(values.stockQty)) || Number(values.stockQty) < 0) {
      nextErrors.stockQty = 'Enter a valid non-negative stock quantity';
    }
    if (
      values.lowStockAlert !== '' &&
      (Number.isNaN(Number(values.lowStockAlert)) || Number(values.lowStockAlert) < 0)
    ) {
      nextErrors.lowStockAlert = 'Enter a valid non-negative alert level';
    }
    if (
      values.sellingPrice === '' ||
      Number.isNaN(Number(values.sellingPrice)) ||
      Number(values.sellingPrice) < 0
    ) {
      nextErrors.sellingPrice = 'Enter a valid selling price';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    onSubmit?.({
      itemName: values.itemName.trim(),
      category: values.category.trim(),
      stockQty: Number(values.stockQty),
      lowStockAlert: values.lowStockAlert === '' ? 5 : Number(values.lowStockAlert),
      sellingPrice: Number(values.sellingPrice),
    });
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
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 700,
            fontSize: '18px',
            color: 'text.primary',
          }}
        >
          {isEditMode ? 'Edit Spare' : 'Add New Spare'}
        </Typography>

        <IconButton
          onClick={onClose}
          size="small"
          aria-label="Close spare form"
          sx={{
            color: 'text.secondary',
            borderRadius: '8px',
            '&:hover': { bgcolor: '#f3f4f5', color: 'text.primary' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent
        sx={{
          px: 3,
          py: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 2.5,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            mt: 0.5,
          }}
        >
          <TextField
            label="Item Name"
            required
            fullWidth
            value={values.itemName}
            onChange={handleChange('itemName')}
            error={Boolean(errors.itemName)}
            helperText={errors.itemName}
            sx={{ flex: 1 }}
          />

          <TextField
            select
            label="Category"
            required
            fullWidth
            value={values.category}
            onChange={handleChange('category')}
            error={Boolean(errors.category)}
            helperText={errors.category}
            sx={{ flex: 1 }}
          >
            {categoryOptions.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          <TextField
            label="Stock Quantity"
            type="number"
            required
            fullWidth
            value={values.stockQty}
            onChange={handleChange('stockQty')}
            error={Boolean(errors.stockQty)}
            helperText={errors.stockQty}
            slotProps={{ htmlInput: { min: 0, step: 1 } }}
            sx={{ flex: 1 }}
          />

          <TextField
            label="Low Stock Alert"
            type="number"
            fullWidth
            value={values.lowStockAlert}
            onChange={handleChange('lowStockAlert')}
            error={Boolean(errors.lowStockAlert)}
            helperText={errors.lowStockAlert || 'Defaults to 5 if left empty'}
            slotProps={{ htmlInput: { min: 0, step: 1 } }}
            sx={{ flex: 1 }}
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
          }}
        >
          <TextField
            label="Selling Price"
            type="number"
            required
            fullWidth
            value={values.sellingPrice}
            onChange={handleChange('sellingPrice')}
            error={Boolean(errors.sellingPrice)}
            helperText={errors.sellingPrice}
            slotProps={{
              htmlInput: { min: 0, step: 'any' },
              input: {
                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
              },
            }}
            sx={{ flex: 1 }}
          />

          <Box sx={{ flex: 1, display: { xs: 'none', sm: 'block' } }} />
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
          disabled={submitting}
          sx={{
            bgcolor: '#f3f4f5',
            color: 'text.primary',
            '&:hover': { bgcolor: '#e7e8e9' },
          }}
        />
        <AppButton
          type="submit"
          text={isEditMode ? 'Save Changes' : 'Add Spare'}
          color="primary"
          disabled={submitting}
        />
      </DialogActions>
    </Box>
  );
};

/**
 * Reusable Add/Edit modal dialog matching the backend Spare schema fields.
 */
const SpareFormModal = ({
  open = false,
  onClose,
  onSubmit,
  initialData = null,
  submitting = false,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: '12px',
          },
        },
      }}
    >
      <SpareFormContent
        key={`${open}-${initialData?._id ?? 'new'}`}
        initialData={initialData}
        onClose={onClose}
        onSubmit={onSubmit}
        submitting={submitting}
      />
    </Dialog>
  );
};

export default SpareFormModal;
