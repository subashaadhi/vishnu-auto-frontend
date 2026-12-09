import React from 'react';
import { Box, InputAdornment, MenuItem, TextField, Typography } from '@mui/material';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AppButton from '../Global/AppButton';

/**
 * Pure controlled toolbar with header summary, CSV export, and filter controls for Sales History.
 */
const SalesToolbar = ({
  searchQuery = '',
  onSearchChange,
  paymentFilter = 'all',
  onPaymentFilterChange,
  dateFilter = 'all',
  onDateFilterChange,
  onExportCsv,
  totalFilteredRevenue = 0,
  totalFilteredBills = 0,
}) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, mb: 3 }}>
      {/* Top Row */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.25 }}>
          <Typography
            variant="h4"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              fontFamily: '"Sora", sans-serif',
              letterSpacing: '-0.5px',
            }}
          >
            Sales History
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontFamily: '"Manrope", sans-serif',
              fontWeight: 500,
              color: 'text.secondary',
              fontSize: '13px',
            }}
          >
            {totalFilteredBills} {totalFilteredBills === 1 ? 'bill' : 'bills'} • ₹
            {Number(totalFilteredRevenue ?? 0).toLocaleString('en-IN')} total
          </Typography>
        </Box>

        <AppButton
          text="Export CSV"
          icon={FileDownloadOutlinedIcon}
          color="secondary"
          onClick={onExportCsv}
          sx={{
            alignSelf: { xs: 'flex-start', sm: 'center' },
            bgcolor: '#e7e8e9',
            color: '#191c1d',
            '&:hover': { bgcolor: '#e1e3e4' },
          }}
        />
      </Box>

      {/* Filter Card */}
      <Box
        sx={{
          bgcolor: '#ffffff',
          border: '1px solid #e1e3e4',
          borderRadius: '12px',
          p: 2,
          boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { md: 'center' },
          gap: 2,
        }}
      >
        <TextField
          size="small"
          placeholder="Search by Bill #, customer name, or phone..."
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
          label="Payment Mode"
          value={paymentFilter}
          onChange={(e) => onPaymentFilterChange?.(e.target.value)}
          sx={{ flex: 1, minWidth: { md: '170px' } }}
        >
          <MenuItem value="all">All Modes</MenuItem>
          <MenuItem value="Cash">Cash</MenuItem>
          <MenuItem value="UPI">UPI</MenuItem>
        </TextField>

        <TextField
          select
          size="small"
          label="Date Range"
          value={dateFilter}
          onChange={(e) => onDateFilterChange?.(e.target.value)}
          sx={{ flex: 1, minWidth: { md: '170px' } }}
        >
          <MenuItem value="all">All Time</MenuItem>
          <MenuItem value="today">Today</MenuItem>
          <MenuItem value="7days">Last 7 Days</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
        </TextField>
      </Box>
    </Box>
  );
};

export default SalesToolbar;
