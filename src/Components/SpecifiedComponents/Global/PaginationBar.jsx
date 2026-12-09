import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const getVisiblePages = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('ellipsis-start');
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  if (end < totalPages - 1) pages.push('ellipsis-end');
  pages.push(totalPages);

  return pages;
};

/**
 * Reusable pagination bar using MUI Flexbox and global theme tokens.
 */
const PaginationBar = ({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
}) => {
  const safeTotalPages = Math.max(0, totalPages);
  const safeCurrentPage = safeTotalPages > 0 ? Math.min(Math.max(1, currentPage), safeTotalPages) : 1;

  const startItem = totalItems === 0 ? 0 : (safeCurrentPage - 1) * itemsPerPage + 1;
  const endItem = totalItems === 0 ? 0 : Math.min(safeCurrentPage * itemsPerPage, totalItems);
  const visiblePages = safeTotalPages > 0 ? getVisiblePages(safeCurrentPage, safeTotalPages) : [];

  const handleChange = (page) => {
    if (!onPageChange || page < 1 || page > safeTotalPages || page === safeCurrentPage) return;
    onPageChange(page);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        pt: 2,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          fontFamily: '"Manrope", sans-serif',
          fontSize: '13px',
          fontWeight: 500,
          color: 'text.secondary',
        }}
      >
        Showing {startItem} - {endItem} of {totalItems} items
      </Typography>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.75,
          flexWrap: 'wrap',
        }}
      >
        <Button
          size="small"
          variant="text"
          disabled={safeCurrentPage <= 1 || safeTotalPages === 0}
          onClick={() => handleChange(safeCurrentPage - 1)}
          startIcon={<ChevronLeftIcon sx={{ fontSize: '18px !important' }} />}
          sx={{
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            fontSize: '13px',
            color: 'text.primary',
            bgcolor: '#f3f4f5',
            borderRadius: '8px',
            px: 1.5,
            py: 0.75,
            minWidth: 'auto',
            '&:hover': { bgcolor: '#e7e8e9' },
            '&.Mui-disabled': { bgcolor: '#f8f9fa', color: 'text.disabled' },
          }}
        >
          Previous
        </Button>

        {visiblePages.map((page) => {
          if (typeof page === 'string') {
            return (
              <Typography
                key={page}
                variant="body2"
                sx={{
                  px: 1,
                  color: 'text.secondary',
                  fontFamily: '"Manrope", sans-serif',
                  userSelect: 'none',
                }}
              >
                ...
              </Typography>
            );
          }

          const isActive = page === safeCurrentPage;

          return (
            <Button
              key={page}
              size="small"
              variant={isActive ? 'contained' : 'text'}
              disableElevation
              onClick={() => handleChange(page)}
              aria-current={isActive ? 'page' : undefined}
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 600,
                fontSize: '13px',
                minWidth: '34px',
                height: '34px',
                p: 0,
                borderRadius: '8px',
                bgcolor: isActive ? 'primary.main' : '#f3f4f5',
                color: isActive ? 'primary.contrastText' : 'text.primary',
                '&:hover': {
                  bgcolor: isActive ? 'primary.dark' : '#e7e8e9',
                },
              }}
            >
              {page}
            </Button>
          );
        })}

        <Button
          size="small"
          variant="text"
          disabled={safeCurrentPage >= safeTotalPages || safeTotalPages === 0}
          onClick={() => handleChange(safeCurrentPage + 1)}
          endIcon={<ChevronRightIcon sx={{ fontSize: '18px !important' }} />}
          sx={{
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 600,
            fontSize: '13px',
            color: 'text.primary',
            bgcolor: '#f3f4f5',
            borderRadius: '8px',
            px: 1.5,
            py: 0.75,
            minWidth: 'auto',
            '&:hover': { bgcolor: '#e7e8e9' },
            '&.Mui-disabled': { bgcolor: '#f8f9fa', color: 'text.disabled' },
          }}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
};

export default PaginationBar;
