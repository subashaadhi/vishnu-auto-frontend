import React from 'react';
import { Box, ButtonBase, Typography } from '@mui/material';

/**
 * Displays up to 4 quick-add spare cards in a responsive Flexbox row.
 */
const FastFavoritesBar = ({ favorites = [], onQuickAdd }) => {
  const visibleFavorites = Array.isArray(favorites) ? favorites.slice(0, 4) : [];

  if (visibleFavorites.length === 0) return null;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      <Typography
        variant="caption"
        sx={{
          fontFamily: '"Manrope", sans-serif',
          fontWeight: 700,
          fontSize: '11px',
          letterSpacing: '0.8px',
          textTransform: 'uppercase',
          color: 'text.secondary',
        }}
      >
        FAST COUNTER FAVORITES (1-CLICK ADD)
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 1.5,
        }}
      >
        {visibleFavorites.map((spare, index) => (
          <ButtonBase
            key={spare._id ?? spare.itemName ?? index}
            onClick={() => onQuickAdd?.(spare)}
            sx={{
              flex: { xs: '1 1 calc(50% - 12px)', md: '1 1 calc(25% - 12px)' },
              minWidth: '170px',
              bgcolor: '#ffffff',
              border: '1px solid #e1e3e4',
              borderRadius: '12px',
              px: 2,
              py: 1.5,
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.5,
              textAlign: 'left',
              transition: 'all 0.15s ease-in-out',
              '&:hover': {
                borderColor: 'primary.main',
                bgcolor: '#f8fafc',
              },
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0, flex: 1 }}>
              <Typography
                variant="subtitle2"
                noWrap
                sx={{
                  fontFamily: '"Manrope", sans-serif',
                  fontWeight: 700,
                  fontSize: '13.5px',
                  color: 'text.primary',
                }}
              >
                {spare.itemName}
              </Typography>
              <Typography
                variant="caption"
                noWrap
                sx={{
                  fontFamily: '"Manrope", sans-serif',
                  fontSize: '11.5px',
                  color: 'text.secondary',
                }}
              >
                {spare.category}
              </Typography>
            </Box>

            <Typography
              variant="subtitle2"
              sx={{
                fontFamily: '"Sora", sans-serif',
                fontWeight: 700,
                fontSize: '14px',
                color: 'primary.main',
                flexShrink: 0,
              }}
            >
              ₹{Number(spare.sellingPrice ?? 0).toLocaleString('en-IN')}
            </Typography>
          </ButtonBase>
        ))}
      </Box>
    </Box>
  );
};

export default FastFavoritesBar;
