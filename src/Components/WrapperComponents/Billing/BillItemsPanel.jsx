import React, { useState } from 'react';
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import BillItemRow from '../../SpecifiedComponents/Billing/BillItemRow';
import CustomSpareModal from '../../SpecifiedComponents/Billing/CustomSpareModal';
import SpareSearchAutocomplete from '../../SpecifiedComponents/Billing/SpareSearchAutocomplete';

/**
 * Pure controlled left/center panel for searching spares and editing bill line items.
 */
const BillItemsPanel = ({
  spares = [],
  billItems = [],
  onAddSpare,
  onAddCustomItem,
  onQtyChange,
  onRateChange,
  onRemoveItem,
}) => {
  const [customModalOpen, setCustomModalOpen] = useState(false);

  const safeBillItems = Array.isArray(billItems) ? billItems : [];
  const totalUnits = safeBillItems.reduce((sum, item) => sum + Number(item.qty ?? 0), 0);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <SpareSearchAutocomplete spares={spares} onSelectSpare={onAddSpare} />

      <Box
        sx={{
          bgcolor: '#ffffff',
          borderRadius: '12px',
          border: '1px solid #e1e3e4',
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {safeBillItems.length === 0 ? (
          <Box sx={{ py: 7, px: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 1 }}>
            <ReceiptLongIcon sx={{ fontSize: 38, color: 'text.disabled' }} />
            <Typography variant="body2" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, color: 'text.secondary' }}>
              No items added to bill yet. Search above or select a fast favorite.
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table sx={{ minWidth: 640 }}>
              <TableHead>
                <TableRow
                  sx={{
                    bgcolor: '#f8fafc',
                    '& th': { borderBottom: '1px solid #e1e3e4', color: 'text.secondary', textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, fontFamily: '"Manrope", sans-serif', py: 1.5 },
                  }}
                >
                  <TableCell sx={{ width: 64 }}>S.NO</TableCell>
                  <TableCell>ITEM NAME & CATEGORY</TableCell>
                  <TableCell align="center">QTY</TableCell>
                  <TableCell align="right">RATE (₹)</TableCell>
                  <TableCell align="right">TOTAL (₹)</TableCell>
                  <TableCell align="center">ACTION</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {safeBillItems.map((item, index) => (
                  <BillItemRow key={item.key} index={index} item={item} onQtyChange={onQtyChange} onRateChange={onRateChange} onRemove={onRemoveItem} />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, alignItems: { sm: 'center' }, justifyContent: 'space-between', gap: 1.5, px: 2.5, py: 1.5, borderTop: '1px solid #e1e3e4', bgcolor: '#f8fafc' }}>
          <Button
            size="small"
            variant="text"
            startIcon={<AddIcon sx={{ fontSize: '18px !important' }} />}
            onClick={() => setCustomModalOpen(true)}
            sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: '13px', textTransform: 'none', color: 'primary.main', alignSelf: { xs: 'flex-start', sm: 'center' }, '&:hover': { bgcolor: '#f0fdf4' } }}
          >
            Add Custom Spare / Item
          </Button>

          <Typography variant="caption" sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600, fontSize: '12.5px', color: 'text.secondary' }}>
            {safeBillItems.length} {safeBillItems.length === 1 ? 'item' : 'items'} in bill • {totalUnits} total {totalUnits === 1 ? 'unit' : 'units'}
          </Typography>
        </Box>
      </Box>

      <CustomSpareModal
        open={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        onAddCustomItem={onAddCustomItem}
      />
    </Box>
  );
};

export default BillItemsPanel;
