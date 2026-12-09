import React from 'react';
import {
  Box,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import StatusBadge from '../../SpecifiedComponents/Global/StatusBadge';
import PaginationBar from '../../SpecifiedComponents/Global/PaginationBar';

/**
 * Displays paginated inventory spare items with edit and delete actions.
 */
const InventoryTable = ({
  spares = [],
  loading = false,
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  itemsPerPage = 10,
  onPageChange,
  onEdit,
  onDelete,
}) => {
  const safeSpares = Array.isArray(spares) ? spares : [];

  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        borderRadius: '12px',
        p: 3,
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}
    >
      <TableContainer>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 5 }}>
            <CircularProgress size={30} />
          </Box>
        ) : safeSpares.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 6,
              textAlign: 'center',
            }}
          >
            <Typography
              variant="body2"
              sx={{
                fontFamily: '"Manrope", sans-serif',
                fontWeight: 600,
                color: 'text.secondary',
              }}
            >
              No spares found.
            </Typography>
          </Box>
        ) : (
          <Table sx={{ minWidth: 650 }}>
            <TableHead>
              <TableRow
                sx={{
                  '& th': {
                    borderBottom: '1px solid #e1e3e4',
                    color: 'text.secondary',
                    textTransform: 'uppercase',
                    fontSize: '11px',
                    fontWeight: 700,
                    fontFamily: '"Manrope", sans-serif',
                    py: 1.5,
                  },
                }}
              >
                <TableCell sx={{ width: 64 }}>#</TableCell>
                <TableCell>Item Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell align="right">Stock Qty</TableCell>
                <TableCell align="right">Selling Price</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {safeSpares.map((item, index) => {
                const serialNumber = (currentPage - 1) * itemsPerPage + index + 1;
                const stockQty = Number(item.stockQty ?? 0);
                const alertThreshold = Number(item.lowStockAlert ?? 5);
                const isLowStock = stockQty <= alertThreshold;
                const sellingPrice = Number(item.sellingPrice ?? 0);

                return (
                  <TableRow
                    key={item._id ?? serialNumber}
                    sx={{
                      '&:hover': { bgcolor: '#f8f9fa' },
                      '& td': { borderBottom: '1px solid #f3f4f5', py: 2 },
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
                        {serialNumber}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontFamily: '"Manrope", sans-serif',
                          fontWeight: 600,
                          color: 'text.primary',
                        }}
                      >
                        {item.itemName}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <StatusBadge text={item.category} type="default" />
                    </TableCell>

                    <TableCell align="right">
                      <StatusBadge
                        text={`${stockQty} ${stockQty === 1 ? 'unit' : 'units'}`}
                        type={isLowStock ? 'warning' : 'primary'}
                      />
                    </TableCell>

                    <TableCell align="right">
                      <Typography
                        variant="subtitle2"
                        sx={{
                          fontFamily: '"Manrope", sans-serif',
                          fontWeight: 700,
                          color: 'text.primary',
                        }}
                      >
                        ₹{sellingPrice.toLocaleString('en-IN')}
                      </Typography>
                    </TableCell>

                    <TableCell align="center">
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 0.75,
                        }}
                      >
                        <Tooltip title="Edit spare">
                          <IconButton
                            size="small"
                            aria-label={`Edit ${item.itemName}`}
                            onClick={() => onEdit?.(item)}
                            sx={{
                              color: '#003ea8',
                              bgcolor: '#dbe1ff',
                              borderRadius: '8px',
                              '&:hover': { bgcolor: '#c7d2fe' },
                            }}
                          >
                            <EditOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Delete spare">
                          <IconButton
                            size="small"
                            aria-label={`Delete ${item.itemName}`}
                            onClick={() => onDelete?.(item)}
                            sx={{
                              color: '#93000a',
                              bgcolor: '#ffdad6',
                              borderRadius: '8px',
                              '&:hover': { bgcolor: '#fecaca' },
                            }}
                          >
                            <DeleteOutlineOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      <Box sx={{ borderTop: '1px solid #f3f4f5' }}>
        <PaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={onPageChange}
        />
      </Box>
    </Box>
  );
};

export default InventoryTable;
