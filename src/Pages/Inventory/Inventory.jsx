import React, { useState, useEffect, useMemo } from 'react';
import { Alert, Box, Snackbar } from '@mui/material';
import Sidebar from '../../Components/WrapperComponents/Global/Sidebar';
import TopHeader from '../../Components/WrapperComponents/Global/TopHeader';
import ConfirmDialog from '../../Components/SpecifiedComponents/Global/ConfirmDialog';
import InventoryToolbar from '../../Components/SpecifiedComponents/Inventory/InventoryToolbar';
import InventoryTable from '../../Components/WrapperComponents/Inventory/InventoryTable';
import SpareFormModal from '../../Components/WrapperComponents/Inventory/SpareFormModal';
import { getSpares, createSpare, updateSpare, deleteSpare } from '../../services/spareApi';
import { exportToCsv } from '../../utils/exportCsv';

const ITEMS_PER_PAGE = 10;
const BASE_CATEGORIES = ['Braking System', 'Lubricants & Fluids', 'Engine Spares', 'Hardware & Tools', 'Electrical & Batteries'];

const Inventory = () => {
  const [spares, setSpares] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', category: 'all', stock: 'all' });
  const [currentPage, setCurrentPage] = useState(1);
  const [formState, setFormState] = useState({ open: false, spare: null, saving: false });
  const [deleteState, setDeleteState] = useState({ target: null, deleting: false });
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const notify = (message, severity = 'success') => setSnackbar({ open: true, message, severity });
  const updateFilter = (key) => (value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  useEffect(() => {
    let active = true;
    getSpares()
      .then((data) => active && setSpares(data))
      .catch((err) => active && setSnackbar({ open: true, message: err.response?.data?.message || 'Failed to load inventory spares.', severity: 'error' }))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const categories = useMemo(() => {
    const merged = new Set(BASE_CATEGORIES);
    spares.forEach((item) => item?.category && merged.add(item.category));
    return Array.from(merged);
  }, [spares]);

  const filteredSpares = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return spares.filter((item) => {
      const qty = Number(item.stockQty ?? 0);
      const alert = Number(item.lowStockAlert ?? 5);
      const matchesSearch = !query || (item.itemName ?? '').toLowerCase().includes(query) || (item.category ?? '').toLowerCase().includes(query);
      const matchesCategory = filters.category === 'all' || item.category === filters.category;
      const matchesStock =
        filters.stock === 'all' ||
        (filters.stock === 'in_stock' && qty > alert) ||
        (filters.stock === 'low_stock' && qty <= alert) ||
        (filters.stock === 'out_of_stock' && qty === 0);
      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [spares, filters]);

  const totalItems = filteredSpares.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedSpares = useMemo(() => {
    const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredSpares.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredSpares, safeCurrentPage]);

  const handleFormSubmit = async (formData) => {
    setFormState((prev) => ({ ...prev, saving: true }));
    try {
      if (formState.spare?._id) {
        const updated = await updateSpare(formState.spare._id, formData);
        if (updated) setSpares((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
        notify('Spare updated successfully.');
      } else {
        const created = await createSpare(formData);
        if (created) setSpares((prev) => [created, ...prev]);
        setCurrentPage(1);
        notify('Spare added successfully.');
      }
      setFormState({ open: false, spare: null, saving: false });
    } catch (error) {
      setFormState((prev) => ({ ...prev, saving: false }));
      notify(error.response?.data?.message || 'Failed to save spare details.', 'error');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteState.target?._id) return;
    setDeleteState((prev) => ({ ...prev, deleting: true }));
    try {
      await deleteSpare(deleteState.target._id);
      setSpares((prev) => prev.filter((item) => item._id !== deleteState.target._id));
      setDeleteState({ target: null, deleting: false });
      notify('Spare deleted successfully.');
    } catch (error) {
      setDeleteState((prev) => ({ ...prev, deleting: false }));
      notify(error.response?.data?.message || 'Failed to delete spare.', 'error');
    }
  };

  const handleExportCsv = () => {
    if (filteredSpares.length === 0) return notify('No spares available to export.', 'info');
    exportToCsv(
      `Inventory_${new Date().toISOString().slice(0, 10)}.csv`,
      ['SKU', 'Item Name', 'Category', 'Stock Qty', 'Low Stock Alert', 'Selling Price'],
      filteredSpares.map((i) => [i._id, i.itemName, i.category, i.stockQty ?? 0, i.lowStockAlert ?? 5, i.sellingPrice ?? 0])
    );
  };

  const closeSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));
  const closeForm = () => !formState.saving && setFormState({ open: false, spare: null, saving: false });

  return (
    <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh' }}>
      <Sidebar />
      <TopHeader />

      <Box component="main" sx={{ flexGrow: 1, ml: '256px', mt: '64px', p: 3 }}>
        <InventoryToolbar
          searchQuery={filters.search}
          onSearchChange={updateFilter('search')}
          categoryFilter={filters.category}
          onCategoryChange={updateFilter('category')}
          stockFilter={filters.stock}
          onStockChange={updateFilter('stock')}
          categories={categories}
          onExportCsv={handleExportCsv}
          onAddClick={() => setFormState({ open: true, spare: null, saving: false })}
        />
        <InventoryTable
          spares={paginatedSpares}
          loading={loading}
          currentPage={safeCurrentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
          onEdit={(spare) => setFormState({ open: true, spare, saving: false })}
          onDelete={(target) => setDeleteState({ target, deleting: false })}
        />
      </Box>

      <SpareFormModal open={formState.open} onClose={closeForm} onSubmit={handleFormSubmit} initialData={formState.spare} submitting={formState.saving} />
      <ConfirmDialog open={Boolean(deleteState.target)} title="Delete Spare" message={`Are you sure you want to delete "${deleteState.target?.itemName}"? This action cannot be undone.`} confirmText="Delete" confirmColor="error" loading={deleteState.deleting} onCancel={() => setDeleteState({ target: null, deleting: false })} onConfirm={handleConfirmDelete} />

      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={closeSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert onClose={closeSnackbar} severity={snackbar.severity} variant="filled" sx={{ fontFamily: '"Manrope", sans-serif', borderRadius: '8px' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Inventory;
