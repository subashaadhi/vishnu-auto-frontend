import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Alert, Box, Snackbar, Typography } from '@mui/material';
import Sidebar from '../../Components/WrapperComponents/Global/Sidebar';
import TopHeader from '../../Components/WrapperComponents/Global/TopHeader';
import StatusBadge from '../../Components/SpecifiedComponents/Global/StatusBadge';
import ConfirmDialog from '../../Components/SpecifiedComponents/Global/ConfirmDialog';
import FastFavoritesBar from '../../Components/SpecifiedComponents/Billing/FastFavoritesBar';
import BillItemsPanel from '../../Components/WrapperComponents/Billing/BillItemsPanel';
import CheckoutPanel from '../../Components/WrapperComponents/Billing/CheckoutPanel';
import BillPrintReceipt from '../../Components/WrapperComponents/Billing/BillPrintReceipt';
import { getSpares } from '../../services/spareApi';
import { createBill } from '../../services/billApi';

const generateBillNo = () => `VA-${Date.now().toString().slice(-6)}`;

const Billing = () => {
  const [spares, setSpares] = useState([]);
  const [billNo, setBillNo] = useState(generateBillNo);
  const [billItems, setBillItems] = useState([]);
  const [customer, setCustomer] = useState({ name: '', phone: '' });
  const [discount, setDiscount] = useState(0);
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [saving, setSaving] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const notify = (message, severity = 'success') => setSnackbar({ open: true, message, severity });

  useEffect(() => {
    let active = true;
    getSpares()
      .then((data) => active && setSpares(data))
      .catch((err) => active && setSnackbar({ open: true, message: err.response?.data?.message || 'Failed to load spares.', severity: 'error' }));
    return () => { active = false; };
  }, []);

  const resetBill = useCallback(() => {
    setBillNo(generateBillNo());
    setBillItems([]);
    setCustomer({ name: '', phone: '' });
    setDiscount(0);
    setPaymentMode('Cash');
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'F2') {
        e.preventDefault();
        resetBill();
        notify('Started a new bill.');
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [resetBill]);

  const favorites = useMemo(() => spares.filter((s) => Number(s.stockQty ?? 0) > 0).slice(0, 4), [spares]);
  const subTotal = useMemo(() => billItems.reduce((sum, i) => sum + Number(i.qty) * Number(i.rate), 0), [billItems]);
  const grandTotal = Math.max(0, subTotal - Number(discount || 0));

  const handleAddSpare = (spare) => {
    const available = Number(spare.stockQty ?? 0);
    if (available <= 0) return notify(`"${spare.itemName}" is out of stock.`, 'warning');

    setBillItems((prev) => {
      const existing = prev.find((i) => i.spareId === spare._id);
      if (existing) {
        if (existing.qty >= available) {
          notify(`Only ${available} units available for "${spare.itemName}".`, 'warning');
          return prev;
        }
        return prev.map((i) => (i.spareId === spare._id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key: spare._id, spareId: spare._id, itemName: spare.itemName, category: spare.category, qty: 1, rate: Number(spare.sellingPrice ?? 0), maxStock: available, isCustom: false }];
    });
  };

  const handleAddCustomItem = ({ itemName, category, qty, rate }) => {
    setBillItems((prev) => [...prev, { key: `custom-${Date.now()}`, spareId: null, itemName, category, qty, rate, maxStock: Infinity, isCustom: true }]);
  };

  const updateItemField = (field) => (key, value) => {
    setBillItems((prev) => prev.map((i) => (i.key === key ? { ...i, [field]: value } : i)));
  };

  const handleSaveAndPrint = async () => {
    if (billItems.length === 0) return notify('Add at least one item before saving.', 'warning');
    setSaving(true);
    try {
      const payload = {
        billNo,
        customerName: customer.name.trim() || 'Walk-in Customer',
        items: billItems.map((i) => ({ ...(i.spareId ? { spareId: i.spareId } : {}), itemName: i.itemName, qty: Number(i.qty), rate: Number(i.rate), total: Number(i.qty) * Number(i.rate) })),
        paymentMode,
        paymentMethod: paymentMode,
        subTotal,
        discount: Number(discount || 0),
        grandTotal,
      };
      const saved = await createBill(payload);
      setReceiptData({ ...(saved || payload), createdAt: saved?.createdAt || new Date().toISOString(), customerPhone: customer.phone.trim() });
      setTimeout(() => window.print(), 100);
      setSpares(await getSpares());
      resetBill();
      notify(`Bill ${billNo} saved successfully.`);
    } catch (error) {
      notify(error.response?.data?.message || 'Failed to save bill.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleWhatsAppBill = () => {
    if (billItems.length === 0) return notify('Add items to share the bill on WhatsApp.', 'warning');
    const lines = billItems.map((i, idx) => `${idx + 1}. ${i.itemName} x${i.qty} = ₹${(i.qty * i.rate).toLocaleString('en-IN')}`);
    const message = `*Vishu Automobiles - Bill ${billNo}*\nCustomer: ${customer.name.trim() || 'Walk-in Customer'}\n\n${lines.join('\n')}\n\nSub-total: ₹${subTotal.toLocaleString('en-IN')}\nDiscount: -₹${Number(discount || 0).toLocaleString('en-IN')}\n*Grand Total: ₹${grandTotal.toLocaleString('en-IN')}* (${paymentMode})`;
    const digits = customer.phone.replace(/\D/g, '');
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
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
            <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 700, fontFamily: '"Sora", sans-serif', letterSpacing: '-0.5px' }}>
              New Bill
            </Typography>
            <StatusBadge text={`#${billNo}`} type="info" />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, alignItems: 'flex-start', gap: 3 }}>
            <Box sx={{ flex: 1, width: '100%', minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <FastFavoritesBar favorites={favorites} onQuickAdd={handleAddSpare} />
              <BillItemsPanel spares={spares} billItems={billItems} onAddSpare={handleAddSpare} onAddCustomItem={handleAddCustomItem} onQtyChange={updateItemField('qty')} onRateChange={updateItemField('rate')} onRemoveItem={(key) => setBillItems((prev) => prev.filter((i) => i.key !== key))} />
            </Box>

            <Box sx={{ width: { xs: '100%', lg: 360 }, flexShrink: 0 }}>
              <CheckoutPanel
                customerName={customer.name}
                onCustomerNameChange={(name) => setCustomer((prev) => ({ ...prev, name }))}
                customerPhone={customer.phone}
                onCustomerPhoneChange={(phone) => setCustomer((prev) => ({ ...prev, phone }))}
                subTotal={subTotal}
                discount={discount}
                onDiscountChange={setDiscount}
                grandTotal={grandTotal}
                paymentMode={paymentMode}
                onPaymentModeChange={setPaymentMode}
                saving={saving}
                disabled={billItems.length === 0}
                onSaveAndPrint={handleSaveAndPrint}
                onWhatsAppBill={handleWhatsAppBill}
                onClearClick={() => setClearOpen(true)}
              />
            </Box>
          </Box>
        </Box>

        <ConfirmDialog open={clearOpen} title="Clear Current Bill" message="Are you sure you want to remove all items and reset this bill?" confirmText="Clear Bill" confirmColor="error" onCancel={() => setClearOpen(false)} onConfirm={() => { resetBill(); setClearOpen(false); notify('Bill cleared.', 'info'); }} />

        <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={closeSnackbar} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
          <Alert onClose={closeSnackbar} severity={snackbar.severity} variant="filled" sx={{ fontFamily: '"Manrope", sans-serif', borderRadius: '8px' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
      <BillPrintReceipt bill={receiptData} />
    </>
  );
};

export default Billing;
