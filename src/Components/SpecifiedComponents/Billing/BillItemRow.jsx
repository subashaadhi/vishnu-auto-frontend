import React from 'react';
import {
  Box,
  IconButton,
  InputAdornment,
  InputBase,
  TableCell,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import RemoveIcon from '@mui/icons-material/Remove';

/**
 * Pure controlled table row atom for an item inside the POS bill table.
 */
const BillItemRow = ({
  index = 0,
  item,
  onQtyChange,
  onRateChange,
  onRemove,
}) => {
  if (!item) return null;

  const serialNo = String(index + 1).padStart(2, '0');
  const qty = Math.max(1, Number(item.qty ?? 1));
  const rate = Math.max(0, Number(item.rate ?? 0));
  const hasMaxStock =
    !item.isCustom &&
    item.maxStock !== undefined &&
    item.maxStock !== null &&
    !Number.isNaN(Number(item.maxStock));
  const maxStock = hasMaxStock ? Math.max(1, Number(item.maxStock)) : Infinity;

  const clampQty = (nextValue) => {
    const parsed = Math.floor(Number(nextValue));
    if (Number.isNaN(parsed) || parsed < 1) return 1;
    return hasMaxStock ? Math.min(parsed, maxStock) : parsed;
  };

  const handleDecrement = () => {
    if (qty <= 1) return;
    onQtyChange?.(item.key, clampQty(qty - 1));
  };

  const handleIncrement = () => {
    if (hasMaxStock && qty >= maxStock) return;
    onQtyChange?.(item.key, clampQty(qty + 1));
  };

  const handleQtyInput = (e) => {
    if (e.target.value === '') return;
    onQtyChange?.(item.key, clampQty(e.target.value));
  };

  const handleRateInput = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      onRateChange?.(item.key, 0);
      return;
    }
    const parsed = Number(raw);
    if (!Number.isNaN(parsed)) {
      onRateChange?.(item.key, Math.max(0, parsed));
    }
  };

  const lineTotal = qty * rate;

  return (
    <TableRow
      sx={{
        '&:hover': { bgcolor: '#f8f9fa' },
        '& td': { borderBottom: '1px solid #f3f4f5', py: 1.75 },
      }}
    >
      <TableCell>
        <Typography
          variant="body2"
          sx={{
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            color: 'text.secondary',
          }}
        >
          {serialNo}
        </Typography>
      </TableCell>

      <TableCell>
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 700,
              color: 'text.primary',
              lineHeight: 1.3,
            }}
          >
            {item.itemName}
          </Typography>
          <Typography
            variant="caption"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              color: 'text.secondary',
              fontSize: '11.5px',
            }}
          >
            {item.category || (item.isCustom ? 'Custom Item' : 'Spare')}
          </Typography>
        </Box>
      </TableCell>

      <TableCell align="center">
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            bgcolor: '#f3f4f5',
            borderRadius: '8px',
            px: 0.5,
            py: 0.25,
            gap: 0.5,
          }}
        >
          <IconButton
            size="small"
            aria-label={`Decrease quantity of ${item.itemName}`}
            disabled={qty <= 1}
            onClick={handleDecrement}
            sx={{
              width: 26,
              height: 26,
              borderRadius: '6px',
              color: 'text.primary',
              '&:hover': { bgcolor: '#e7e8e9' },
            }}
          >
            <RemoveIcon sx={{ fontSize: '16px' }} />
          </IconButton>

          <InputBase
            type="number"
            value={qty}
            onChange={handleQtyInput}
            inputProps={{
              min: 1,
              max: hasMaxStock ? maxStock : undefined,
              'aria-label': `Quantity of ${item.itemName}`,
              style: {
                textAlign: 'center',
                width: '36px',
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 700,
                fontSize: '13px',
                padding: 0,
              },
            }}
          />

          <IconButton
            size="small"
            aria-label={`Increase quantity of ${item.itemName}`}
            disabled={hasMaxStock && qty >= maxStock}
            onClick={handleIncrement}
            sx={{
              width: 26,
              height: 26,
              borderRadius: '6px',
              color: 'text.primary',
              '&:hover': { bgcolor: '#e7e8e9' },
            }}
          >
            <AddIcon sx={{ fontSize: '16px' }} />
          </IconButton>
        </Box>
      </TableCell>

      <TableCell align="right">
        <TextField
          size="small"
          type="number"
          value={rate}
          onChange={handleRateInput}
          slotProps={{
            htmlInput: {
              min: 0,
              step: 'any',
              'aria-label': `Rate for ${item.itemName}`,
              style: { textAlign: 'right', fontFamily: '"Manrope", sans-serif', fontWeight: 600 },
            },
            input: {
              startAdornment: <InputAdornment position="start">₹</InputAdornment>,
            },
          }}
          sx={{ width: '120px' }}
        />
      </TableCell>

      <TableCell align="right">
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 700,
            color: 'text.primary',
          }}
        >
          ₹{lineTotal.toLocaleString('en-IN')}
        </Typography>
      </TableCell>

      <TableCell align="center">
        <IconButton
          size="small"
          aria-label={`Remove ${item.itemName}`}
          onClick={() => onRemove?.(item.key)}
          sx={{
            color: '#93000a',
            bgcolor: '#ffdad6',
            borderRadius: '8px',
            '&:hover': { bgcolor: '#fecaca' },
          }}
        >
          <DeleteOutlineOutlinedIcon fontSize="small" />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default BillItemRow;
