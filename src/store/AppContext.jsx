import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import * as seed from '../data/mockData';

const AppContext = createContext(null);

const STORAGE_KEY = 'chaskaa-admin-state-v1';

const initialState = {
  vendors: seed.vendors,
  riders: seed.riders,
  orders: seed.orders,
  subscriptions: seed.subscriptions,
  tickets: seed.tickets,
  coupons: seed.coupons,
  banners: seed.banners,
  alerts: seed.initialAlerts,
  session: null,
  cart: [],
  customerOrders: seed.customerOrders,
  mySubscriptions: seed.mySubscriptions,
  walletBalance: 350,
  walletTxns: [
    { id: 'w1', label: 'Refund • CHS42883', amount: 320, credit: true, at: '20 Nov 2026, 11:10 AM' },
    { id: 'w2', label: 'Cashback • CHASKAA30', amount: 50, credit: true, at: '19 Nov 2026, 08:40 PM' },
    { id: 'w3', label: 'Order • CHS42871', amount: 1999, credit: false, at: '17 Nov 2026, 02:15 PM' },
    { id: 'w4', label: 'Referral reward', amount: 100, credit: true, at: '15 Nov 2026, 09:00 AM' },
  ],
  address: {
    label: 'Home',
    line: 'Flat 302, A-Block, Sushant Golf City, Bhojan Homes',
    city: 'Lucknow',
    pincode: '226030',
  },
  addresses: [
    { id: 'a1', label: 'Home', line: 'Flat 302, A-Block, Sushant Golf City, Bhojan Homes', city: 'Lucknow', pincode: '226030', phone: '+91 98765 43210', isDefault: true },
    { id: 'a2', label: 'Work', line: 'Chaskaa HQ, Vibhuti Khand, Gomti Nagar', city: 'Lucknow', pincode: '226010', phone: '+91 98765 43210', isDefault: false },
  ],
  profile: { name: 'Akash Rai', phone: '+91 98765 43210', email: 'akash.rai@example.com', type: 'Student' },
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const saved = JSON.parse(raw);
    return { ...initialState, ...saved, profile: { ...initialState.profile, ...(saved.profile || {}) } };
  } catch {
    return initialState;
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(load);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const notify = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3200);
  };

  const updateRow = (key, id, patch, message) => {
    setState((s) => ({
      ...s,
      [key]: s[key].map((row) => (row.id === id ? { ...row, ...patch } : row)),
    }));
    if (message) notify(message);
  };

  const addRow = (key, row, message) => {
    setState((s) => ({ ...s, [key]: [row, ...s[key]] }));
    if (message) notify(message);
  };

  const dismissAlert = (id) => {
    setState((s) => ({ ...s, alerts: s.alerts.filter((a) => a.id !== id) }));
  };

  const actions = {
    signIn: (account) => {
      setState((s) => ({ ...s, session: { role: account.role, name: account.name, email: account.email, title: account.title, at: Date.now() } }));
      notify(`Signed in as ${account.title}`);
    },
    signOut: () => {
      setState((s) => ({ ...s, session: null }));
      notify('Signed out successfully');
    },
    setVendorStatus: (id, status) => updateRow('vendors', id, { status }, `Vendor ${status.toLowerCase()} successfully`),
    updateCommission: (id, commission) => updateRow('vendors', id, { commission }, `Commission updated to ${commission}`),
    setRiderKyc: (id, kyc) => updateRow('riders', id, { kyc }, `KYC ${kyc.toLowerCase()}`),
    toggleRiderOnline: (id, online) => updateRow('riders', id, { online }, online ? 'Rider is now online' : 'Rider is now offline'),
    updateRiderZone: (id, zone) => updateRow('riders', id, { zone }, `Zone updated to ${zone}`),
    assignRider: (orderId, rider) => updateRow('orders', orderId, { rider, status: rider ? 'Out for delivery' : 'Confirmed' }, rider ? `Rider ${rider} assigned` : 'Rider unassigned'),
    setOrderStatus: (orderId, status) => updateRow('orders', orderId, { status }, `Order marked ${status.toLowerCase()}`),
    setSubscriptionStatus: (id, status) => updateRow('subscriptions', id, { status }, `Subscription ${status.toLowerCase()}`),
    resolveTicket: (id) => updateRow('tickets', id, { status: 'Resolved' }, 'Ticket resolved'),
    addCoupon: (coupon) => addRow('coupons', coupon, `Coupon ${coupon.code} created`),
    toggleCoupon: (id, status) => updateRow('coupons', id, { status }, `Coupon ${status.toLowerCase()}`),
    addBanner: (banner) => addRow('banners', banner, 'Banner campaign created'),

    // Customer web app
    addToCart: (item) => {
      setState((s) => {
        const found = s.cart.find((c) => c.id === item.id);
        return { ...s, cart: found ? s.cart.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c)) : [...s.cart, { ...item, qty: 1 }] };
      });
      notify(`${item.name} added to cart`);
    },
    updateCartQty: (id, qty) => setState((s) => ({ ...s, cart: qty <= 0 ? s.cart.filter((c) => c.id !== id) : s.cart.map((c) => (c.id === id ? { ...c, qty } : c)) })),
    removeFromCart: (id) => setState((s) => ({ ...s, cart: s.cart.filter((c) => c.id !== id) })),
    clearCart: () => setState((s) => ({ ...s, cart: [] })),
    placeCustomerOrder: (order) => {
      setState((s) => {
        const tx = { id: 'w' + Date.now(), label: `Order • ${order.id}`, amount: order.total, credit: false, at: 'Just now' };
        const walletBalance = order.payment === 'wallet' ? Math.max(0, s.walletBalance - order.total) : s.walletBalance;
        return { ...s, customerOrders: [order, ...s.customerOrders], cart: [], walletBalance, walletTxns: [tx, ...s.walletTxns] };
      });
      notify('Order placed successfully!');
    },
    subscribeToPlan: (sub) => {
      setState((s) => {
        const tx = { id: 'w' + Date.now(), label: `Subscription • ${sub.plan}`, amount: sub.price, credit: false, at: 'Just now' };
        const walletBalance = sub.payment === 'wallet' ? Math.max(0, s.walletBalance - sub.price) : s.walletBalance;
        return { ...s, mySubscriptions: [sub, ...s.mySubscriptions], walletBalance, walletTxns: [tx, ...s.walletTxns] };
      });
      notify('Subscription activated!');
    },
    toggleMySubscription: (id) => setState((s) => ({
      ...s,
      mySubscriptions: s.mySubscriptions.map((x) => x.id === id ? { ...x, status: x.status === 'Paused' ? 'Active' : 'Paused' } : x),
    })),
    topUpWallet: (amount) => {
      setState((s) => ({ ...s, walletBalance: s.walletBalance + amount, walletTxns: [{ id: 'w' + Date.now(), label: 'Wallet top-up', amount, credit: true, at: 'Just now' }, ...s.walletTxns] }));
      notify(`₹${amount} added to wallet`);
    },
    updateProfile: (patch) => { setState((s) => ({ ...s, profile: { ...s.profile, ...patch } })); notify('Profile updated'); },
    saveAddress: (addr) => {
      setState((s) => {
        const exists = s.addresses.some((a) => a.id === addr.id);
        let addresses = exists ? s.addresses.map((a) => a.id === addr.id ? { ...a, ...addr } : a) : [...s.addresses, { ...addr, id: 'a' + Date.now() }];
        if (addr.isDefault) addresses = addresses.map((a) => ({ ...a, isDefault: a.id === (addr.id || addresses[addresses.length - 1].id) }));
        const def = addresses.find((a) => a.isDefault) || addresses[0];
        return { ...s, addresses, address: def ? { label: def.label, line: def.line, city: def.city, pincode: def.pincode } : s.address };
      });
      notify('Address saved');
    },
    deleteAddress: (id) => setState((s) => {
      const addresses = s.addresses.filter((a) => a.id !== id);
      const def = addresses.find((a) => a.isDefault) || addresses[0];
      return { ...s, addresses, address: def ? { label: def.label, line: def.line, city: def.city, pincode: def.pincode } : s.address };
    }),
    setDefaultAddress: (id) => setState((s) => {
      const addresses = s.addresses.map((a) => ({ ...a, isDefault: a.id === id }));
      const def = addresses.find((a) => a.id === id);
      return { ...s, addresses, address: def ? { label: def.label, line: def.line, city: def.city, pincode: def.pincode } : s.address };
    }),
    placeSupportTicket: (ticket) => { addRow('tickets', ticket, 'Support request submitted'); },
    dismissAlert,
    notify,
  };

  const value = useMemo(() => ({ ...state, ...actions, toast }), [state, toast]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
