import React, { useState, useEffect, useMemo } from 'react';
import { Alert, Box, Snackbar } from '@mui/material';
import Sidebar from '../../Components/WrapperComponents/Global/Sidebar';
import TopHeader from '../../Components/WrapperComponents/Global/TopHeader';
import SalesToolbar from '../../Components/SpecifiedComponents/Sales/SalesToolbar';
import SalesTable from '../../Components/WrapperComponents/Sales/SalesTable';
import BillDetailModal from '../../Components/WrapperComponents/Sales/BillDetailModal';
import BillPrintReceipt from '../../Components/WrapperComponents/Billing/BillPrintReceipt';
import { getBills } from '../../services/billApi';
import { exportToCsv } from '../../utils/exportCsv';

const ITEMS_PER_PAGE = 10;

const matchesDateRange = (createdAt, range) => {
  if (range === 'all') return true;
  if (!createdAt) return false;
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return false;

  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (range === 'today') return date >= startOfToday;
  if (range === '7days') return date >= new Date(startOfToday.getTime() - 6 * 86400000);
  if (range === 'month') return date >= new Date(now.getFullYear(), now.getMonth(), 1);
  return true;
};

const SalesHistory = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', payment: 'all', date: 'all' });
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBill, setSelectedBill] = useState(null);
  const [printBill, setPrintBill] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'error' });

  const updateFilter = (key) => (value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  useEffect(() => {
    let active = true;
    getBills()
      .then((data) => active && setBills(data))
      .catch((err) => active && setSnackbar({ open: true, message: err.response?.data?.message || 'Failed to load sales history.', severity: 'error' }))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const filteredBills = useMemo(() => {
    const query = filters.search.trim().toLowerCase();
    return bills.filter((bill) => {
      const billNo = (bill.billNo || bill.billNumber || '').toLowerCase();
      const customer = (bill.customerName || 'Walk-in Customer').toLowerCase();
      const phone = (bill.customerPhone || '').toLowerCase();
      const mode = bill.paymentMode || 'Cash';

      const matchesSearch = !query || billNo.includes(query) || customer.includes(query) || phone.includes(query);
      const matchesPayment =
        filters.payment === 'all' ||
        (filters.payment === 'UPI' ? mode.toLowerCase().includes('upi') : mode === filters.payment);

      return matchesSearch && matchesPayment && matchesDateRange(bill.createdAt, filters.date);
    });
  }, [bills, filters]);

  const totalItems = filteredBills.length;
  const totalRevenue = useMemo(() => filteredBills.reduce((sum, b) => sum + Number(b.grandTotal ?? 0), 0), [filteredBills]);
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedBills = useMemo(() => {
    const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredBills.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredBills, safeCurrentPage]);

  const handleExportCsv = () => {
    if (filteredBills.length === 0) {
      setSnackbar({ open: true, message: 'No bills available to export.', severity: 'info' });
      return;
    }
    exportToCsv(
      'vishu-sales-history.csv',
      ['Bill #', 'Date & Time', 'Customer', 'Phone', 'Items', 'Payment Mode', 'Sub-total', 'Discount', 'Grand Total'],
      filteredBills.map((b) => [
        b.billNo || b.billNumber || '',
        b.createdAt ? new Date(b.createdAt).toLocaleString('en-IN') : '',
        b.customerName || 'Walk-in Customer',
        b.customerPhone || '',
        Array.isArray(b.items) ? b.items.length : 0,
        b.paymentMode || 'Cash',
        b.subTotal ?? 0,
        b.discount ?? 0,
        b.grandTotal ?? 0,
      ])
    );
  };

  const handlePrintBill = (bill) => {
    if (!bill) return;
    setPrintBill(bill);
    setTimeout(() => window.print(), 100);
  };

  const handleWhatsAppShare = (bill) => {
    if (!bill) return;
    const items = Array.isArray(bill.items) ? bill.items : [];
    const lines = items.map((i, idx) => `${idx + 1}. ${i.itemName} x${i.qty} = ₹${Number(i.total ?? i.qty * i.rate).toLocaleString('en-IN')}`);
    const message = `*Vishu Automobiles - Bill ${bill.billNo || bill.billNumber || ''}*\nCustomer: ${bill.customerName || 'Walk-in Customer'}\n\n${lines.join('\n')}\n\nSub-total: ₹${Number(bill.subTotal ?? 0).toLocaleString('en-IN')}\nDiscount: -₹${Number(bill.discount ?? 0).toLocaleString('en-IN')}\n*Grand Total: ₹${Number(bill.grandTotal ?? 0).toLocaleString('en-IN')}* (${bill.paymentMode || 'Cash'})`;
    const digits = (bill.customerPhone || '').replace(/\D/g, '');
    const phoneTarget = digits.length === 10 ? `91${digits}` : digits;
    window.open(`https://wa.me/${phoneTarget}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const closeSnackbar = () => setSnackbar((prev) => ({ ...prev, open: false }));

  return (
    <>
      <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh', '@media print': { display: 'none' } }}>
        <Sidebar />
        <TopHeader />
        <Box component="main" sx={{ flexGrow: 1, ml: '256px', mt: '64px', p: 3, minWidth: 0 }}>
          <SalesToolbar
            searchQuery={filters.search}
            onSearchChange={updateFilter('search')}
            paymentFilter={filters.payment}
            onPaymentFilterChange={updateFilter('payment')}
            dateFilter={filters.date}
            onDateFilterChange={updateFilter('date')}
            onExportCsv={handleExportCsv}
            totalFilteredRevenue={totalRevenue}
            totalFilteredBills={totalItems}
          />
          <SalesTable
            bills={paginatedBills}
            loading={loading}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            itemsPerPage={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
            onViewBill={setSelectedBill}
            onPrintBill={handlePrintBill}
          />
        </Box>

        <BillDetailModal open={Boolean(selectedBill)} bill={selectedBill} onClose={() => setSelectedBill(null)} onPrint={handlePrintBill} onWhatsAppShare={handleWhatsAppShare} />

        <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={closeSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <Alert onClose={closeSnackbar} severity={snackbar.severity} variant="filled" sx={{ fontFamily: '"Manrope", sans-serif', borderRadius: '8px' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
      <BillPrintReceipt bill={printBill} />
    </>
  );
};

export default SalesHistory;
