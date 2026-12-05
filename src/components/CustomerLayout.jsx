import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../store/AppContext';
import { Icon, Toast } from './ui';
import LogoutButton from './LogoutButton';

function CustomerLogo() {
  return (
    <Link to="/customer" className="flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-chaskaa-600 text-base font-black text-white shadow-sm">C</span>
      <span className="text-xl font-extrabold tracking-tight text-[#51010e]">Chaskaa</span>
    </Link>
  );
}

const navItems = [
  { to: '/customer', label: 'Home', icon: 'Home', end: true },
  { to: '/customer/tiffin', label: 'Tiffin', icon: 'Soup' },
  { to: '/customer/restaurants', label: 'Food', icon: 'Utensils' },
  { to: '/customer/orders', label: 'Orders', icon: 'ShoppingBag' },
  { to: '/customer/profile', label: 'Profile', icon: 'User' },
];

export default function CustomerLayout() {
  const { cart, address, toast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const cartCount = cart.reduce((a, c) => a + c.qty, 0);
  const cartTotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
  const hideCartBar = ['/customer/cart', '/customer/checkout'].includes(location.pathname) || location.pathname.startsWith('/customer/success');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/customer/restaurants?q=${encodeURIComponent(query.trim())}` : '/customer/restaurants');
  };

  return (
    <div className="min-h-screen bg-[#fff9f6] pb-[calc(170px+var(--safe-b))] lg:pb-0">
      <div className="h-1 bg-active-nav safe-top" />

      <header className="sticky top-0 z-40 border-b border-[#f4e3e0]/90 bg-[#fffaf8]/96 backdrop-blur-xl">
        <div className="flex w-full items-center gap-2 px-4 pt-3 pb-2 sm:px-6 lg:px-8 2xl:px-10">
          <button className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-[#6d585b] active:bg-[#f8efee] lg:hidden" onClick={() => navigate(-1)} aria-label="Back"><Icon name="ArrowLeft" size={20} /></button>
          <CustomerLogo />
          <button onClick={() => navigate('/customer/profile')} className="ml-1 hidden min-w-0 text-left sm:block">
            <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-chaskaa-600"><Icon name="MapPin" size={12} /> Deliver to</p>
            <p className="max-w-[230px] truncate text-xs font-bold text-[#4a3438]">{address.line}, {address.pincode} <Icon name="ChevronDown" size={12} className="inline" /></p>
          </button>

          <form onSubmit={submitSearch} className="relative ml-auto hidden w-full max-w-xs md:block">
            <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b09b9d]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full rounded-2xl border border-[#f0dfdc] bg-[#fff7f5] py-2.5 pl-9 pr-3 text-sm outline-none focus:border-chaskaa-400 focus:ring-4 focus:ring-chaskaa-100" placeholder="Search food, tiffin, restaurants..." />
          </form>

          <nav className="ml-auto hidden items-center gap-1 lg:flex">
            {navItems.slice(0, 4).map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `rounded-xl px-3 py-2 text-xs font-bold ${isActive ? 'bg-chaskaa-50 text-chaskaa-700' : 'text-[#6d585b] hover:bg-chaskaa-50'}`}>{n.label}</NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button onClick={() => navigate('/customer/cart')} className="relative grid h-10 w-10 place-items-center rounded-xl bg-chaskaa-50 text-chaskaa-700 transition active:scale-95 hover:bg-chaskaa-100" aria-label="Cart">
              <Icon name="ShoppingBag" size={18} />
              {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-chaskaa-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">{cartCount}</span>}
            </button>
            <span className="hidden sm:block"><LogoutButton variant="text" /></span>
            <span className="sm:hidden"><LogoutButton variant="icon" /></span>
          </div>
        </div>

        <div className="w-full px-4 pb-3 sm:px-6 lg:px-8 2xl:px-10">
          <button onClick={() => navigate('/customer/profile')} className="mb-2 flex w-full min-w-0 items-center gap-2 text-left sm:hidden">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-chaskaa-50 text-chaskaa-600"><Icon name="MapPin" size={14} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-bold uppercase tracking-wide text-chaskaa-600">Deliver to</span>
              <span className="block truncate text-xs font-bold text-[#4a3438]">{address.line}, {address.pincode}</span>
            </span>
            <Icon name="ChevronDown" size={14} className="shrink-0 text-[#8a7477]" />
          </button>
          <form onSubmit={submitSearch} className="relative md:hidden">
            <Icon name="Search" size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#b09b9d]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} className="w-full rounded-2xl border border-[#f0dfdc] bg-[#fff7f5] py-3 pl-10 pr-4 text-sm outline-none focus:border-chaskaa-400 focus:ring-4 focus:ring-chaskaa-100" placeholder="Search food, tiffin, restaurants..." />
          </form>
        </div>
      </header>

      <main className="w-full px-4 py-4 sm:px-6 sm:py-7 lg:px-8 2xl:px-10">
        <Outlet />
        <footer className="mt-12 border-t border-[#f0e0dc] pt-6 text-center text-[11px] text-[#a89598]">
          <p className="font-extrabold text-chaskaa-600">Chaskaa · Har bite Mein Chaskaa</p>
          <p className="mt-1">Fresh food, daily tiffin and corporate meals — delivered with care.</p>
          <div className="mt-3 flex justify-center"><LogoutButton variant="link" /></div>
        </footer>
      </main>

      {cartCount > 0 && !hideCartBar && (
        <button onClick={() => navigate('/customer/cart')}
          className="fixed bottom-[calc(76px+var(--safe-b))] left-3 right-3 z-30 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#51010e] px-3.5 py-3 text-left text-white shadow-float transition active:scale-[.99] lg:bottom-6 lg:left-1/2 lg:right-auto lg:w-[440px] lg:-translate-x-1/2">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/15 text-xs font-extrabold">{cartCount}</span>
          <div className="min-w-0 flex-1"><p className="text-xs font-extrabold">View cart</p><p className="truncate text-[10px] text-white/75">{inr(cartTotal)} · Ready to checkout</p></div>
          <span className="rounded-xl bg-chaskaa-500 px-3.5 py-2.5 text-[11px] font-extrabold shadow-sm">Checkout →</span>
        </button>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#f1e1de] bg-white/96 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 px-2">
          {navItems.map((n) => {
            const active = n.end ? location.pathname === n.to : location.pathname.startsWith(n.to);
            return (
              <NavLink key={n.to} to={n.to} end={n.end} className={() => `flex flex-col items-center gap-1 py-2.5 text-[10px] font-bold transition ${active ? 'text-chaskaa-600' : 'text-[#9b888b]'}`}>
                <span className={`relative grid h-9 w-9 place-items-center rounded-2xl transition ${active ? 'bg-chaskaa-50 text-chaskaa-600' : ''}`}>
                  <Icon name={n.icon} size={19} />
                  {n.to === '/customer/orders' && cartCount > 0 ? null : null}
                </span>
                <span>{n.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>

      <Toast toast={toast} />
    </div>
  );
}
