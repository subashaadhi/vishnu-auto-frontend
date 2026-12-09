import React, { useState } from 'react';
import {
  Autocomplete,
  Box,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

/**
 * Pure controlled-selection Autocomplete atom for searching and adding spares.
 */
const SpareSearchAutocomplete = ({ spares = [], onSelectSpare }) => {
  const [searchInput, setSearchInput] = useState('');
  const safeSpares = Array.isArray(spares) ? spares : [];

  return (
    <Autocomplete
      options={safeSpares}
      value={null}
      inputValue={searchInput}
      onInputChange={(_, newInput) => setSearchInput(newInput)}
      onChange={(_, selectedSpare) => {
        if (selectedSpare) {
          onSelectSpare?.(selectedSpare);
          setSearchInput('');
        }
      }}
      getOptionLabel={(option) => (typeof option === 'string' ? option : option.itemName || '')}
      isOptionEqualToValue={(option, value) => option._id === value?._id}
      filterOptions={(options, { inputValue }) => {
        const query = inputValue.trim().toLowerCase();
        if (!query) return options;
        return options.filter(
          (opt) =>
            (opt.itemName ?? '').toLowerCase().includes(query) ||
            (opt.category ?? '').toLowerCase().includes(query)
        );
      }}
      noOptionsText="No matching spares found"
      renderOption={(props, option) => {
        const { key, ...optionProps } = props;
        const stock = Number(option.stockQty ?? 0);
        return (
          <Box
            component="li"
            key={key}
            {...optionProps}
            sx={{
              display: 'flex !important',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              width: '100%',
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <Typography
                variant="subtitle2"
                noWrap
                sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 600 }}
              >
                {option.itemName}
              </Typography>
              <Typography
                variant="caption"
                sx={{ fontFamily: '"Manrope", sans-serif', color: 'text.secondary' }}
              >
                {option.category}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 600,
                  color: stock <= 0 ? '#93000a' : 'text.secondary',
                }}
              >
                Stock: {stock}
              </Typography>
              <Typography
                variant="subtitle2"
                sx={{ fontFamily: '"Sora", sans-serif', fontWeight: 700, color: 'primary.main' }}
              >
                ₹{Number(option.sellingPrice ?? 0).toLocaleString('en-IN')}
              </Typography>
            </Box>
          </Box>
        );
      }}
      renderInput={(params) => {
        const autocompleteInputProps = params.slotProps?.input ?? params.InputProps ?? {};
        return (
          <TextField
            {...params}
            size="small"
            placeholder="Search item by name to add..."
            sx={{
              bgcolor: '#ffffff',
              borderRadius: '12px',
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                fontFamily: '"Manrope", sans-serif',
              },
            }}
            slotProps={{
              ...params.slotProps,
              input: {
                ...autocompleteInputProps,
                startAdornment: (
                  <>
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: 'text.secondary', fontSize: '20px' }} />
                    </InputAdornment>
                    {autocompleteInputProps?.startAdornment ?? params.InputProps?.startAdornment}
                  </>
                ),
              },
            }}
          />
        );
      }}
    />
  );
};

export default SpareSearchAutocomplete;
