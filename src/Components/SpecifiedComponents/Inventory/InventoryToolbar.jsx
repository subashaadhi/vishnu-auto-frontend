import React from 'react';
import { Box, InputAdornment, MenuItem, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import SearchIcon from '@mui/icons-material/Search';
import AppButton from '../Global/AppButton';

/**
 * Controlled Inventory header actions and filter toolbar.
 */
const InventoryToolbar = ({
  searchQuery = '',
  onSearchChange,
  categoryFilter = 'all',
  onCategoryChange,
  stockFilter = 'all',
  onStockChange,
  categories = [],
  onExportCsv,
  onAddClick,
}) => {
  return (
    <>
      {/* Top Action Row */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: 'primary.main',
            fontWeight: 700,
            fontFamily: '"Sora", sans-serif',
            letterSpacing: '-0.5px',
          }}
        >
          Inventory
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
          <AppButton
            text="Export CSV"
            icon={DownloadIcon}
            color="secondary"
            onClick={onExportCsv}
            sx={{
              bgcolor: '#e7e8e9',
              color: '#191c1d',
              '&:hover': { bgcolor: '#e1e3e4' },
            }}
          />

          <AppButton
            text="Add New Spare"
            icon={AddIcon}
            color="primary"
            onClick={onAddClick}
          />
        </Box>
      </Box>

      {/* Filter Card */}
      <Box
        sx={{
          bgcolor: '#ffffff',
          borderRadius: '12px',
          p: 2.5,
          mb: 3,
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { md: 'center' },
          gap: 2,
        }}
      >
        <TextField
          size="small"
          placeholder="Search by item name or category..."
          value={searchQuery}
          onChange={(e) => onSearchChange?.(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary', fontSize: '20px' }} />
                </InputAdornment>
              ),
            },
          }}
          sx={{ flex: 2 }}
        />

        <TextField
          select
          size="small"
          label="Category"
          value={categoryFilter}
          onChange={(e) => onCategoryChange?.(e.target.value)}
          sx={{ flex: 1, minWidth: { md: '200px' } }}
        >
          <MenuItem value="all">All Categories</MenuItem>
          {categories.map((category) => (
            <MenuItem key={category} value={category}>
              {category}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          select
          size="small"
          label="Stock Status"
          value={stockFilter}
          onChange={(e) => onStockChange?.(e.target.value)}
          sx={{ flex: 1, minWidth: { md: '180px' } }}
        >
          <MenuItem value="all">All Stock</MenuItem>
          <MenuItem value="in_stock">In Stock</MenuItem>
          <MenuItem value="low_stock">Low Stock</MenuItem>
          <MenuItem value="out_of_stock">Out of Stock</MenuItem>
        </TextField>
      </Box>
    </>
  );
};

export default InventoryToolbar;
