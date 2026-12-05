import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { categories, categoryCatalog, customerBanners, offerCoupons, paymentMethods, popularDishes, restaurants, tiffinPlansCustomer, weeklyMenu } from '../data/customerData';
import { bannerImages, categoryImages, dishImage, planImages, restaurantImage } from '../data/images';
import { useApp } from '../store/AppContext';
import { Badge, Icon } from '../components/ui';
import LogoutButton from '../components/LogoutButton';

const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

function Section({ title, action, children }) {
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-end justify-between gap-3">
        <h2 className="text-lg font-extrabold tracking-tight text-[#2b1d20]">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ---------------- Login / OTP ---------------- */
export function CustomerLogin() {
  const navigate = useNavigate();
  const [step, setStep] = useState('phone');
  const [phone, setPhone] = useState('98765 43210');
  const [otp, setOtp] = useState('');
  return (
    <div className="mx-auto max-w-md py-6">
      <div className="mb-8 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-chaskaa-600 text-3xl font-black text-white shadow-float">C</span>
        <p className="mt-4 text-2xl font-extrabold text-[#5c0f18]">Chaskaa</p>
        <p className="text-xs font-semibold uppercase tracking-widest text-chaskaa-500">Har Bite Mein Chaskaa</p>
      </div>
      <div className="card p-6">
        {step === 'phone' ? (
          <>
            <h1 className="text-xl font-extrabold text-[#2b1d20]">Login to your Chaskaa Account</h1>
            <p className="mt-1 text-xs text-[#8a7477]">Order food, subscribe to tiffin plans and more, all in one place!</p>
            <label className="mt-6 block"><span className="label">Enter Mobile Number</span>
              <div className="flex items-center rounded-xl border border-[#eadddd] bg-white focus-within:border-chaskaa-400 focus-within:ring-4 focus-within:ring-chaskaa-100">
                <span className="px-3 text-sm font-bold text-[#6d585b]">+91</span>
                <input className="w-full bg-transparent py-3 pr-3 text-sm outline-none" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter Mobile Number" />
              </div>
            </label>
            <button className="btn-primary mt-5 w-full !py-3" onClick={() => setStep('otp')}>Send OTP</button>
            <div className="my-5 flex items-center gap-3 text-[11px] text-[#a89598]"><span className="h-px flex-1 bg-[#eee1de]" /> OR <span className="h-px flex-1 bg-[#eee1de]" /></div>
            <button className="btn-ghost w-full" onClick={() => setStep('otp')}><Icon name="User" size={16} /> Continue with Google</button>
          </>
        ) : (
          <>
            <button className="mb-4 flex items-center gap-1 text-xs font-bold text-chaskaa-600" onClick={() => setStep('phone')}><Icon name="ArrowLeft" size={14} /> Change number</button>
            <h1 className="text-xl font-extrabold text-[#2b1d20]">Verify OTP</h1>
            <p className="mt-1 text-xs text-[#8a7477]">We've sent a 6-digit OTP to +91 {phone} · <button className="font-bold text-chaskaa-600">Edit</button></p>
            <input className="mt-6 w-full rounded-xl border border-[#eadddd] py-3 text-center text-2xl font-extrabold tracking-[.5em] outline-none focus:border-chaskaa-400 focus:ring-4 focus:ring-chaskaa-100" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="••••••" />
            <p className="mt-3 text-center text-[11px] text-[#8a7477]">Resend OTP in 00:28 · Demo code 123456</p>
            <button className="btn-primary mt-5 w-full !py-3" onClick={() => navigate('/customer')}>Verify & Continue</button>
          </>
        )}
      </div>
      <p className="mt-6 text-center text-[11px] leading-relaxed text-[#a89598]">By continuing, you agree to Chaskaa's Terms, Privacy Policy and Refund Policy.</p>
    </div>
  );
}

function DishCard({ dish }) {
  const { addToCart } = useApp();
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#f6e4ea] bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-float">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={dishImage(dish.name, dish.category)} alt={dish.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded-lg bg-white/95 px-2 py-1 text-[10px] font-extrabold text-[#2b1d20] shadow-sm"><Icon name="Star" size={11} className="fill-amber-400 text-amber-400" />{dish.rating}</span>
      </div>
      <div className="p-3">
        <div className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 shrink-0 rounded-sm border-2 border-emerald-600 bg-emerald-100" /><p className="truncate text-xs font-extrabold text-[#2b1d20]">{dish.name}</p></div>
        <p className="mt-0.5 truncate text-[10px] text-[#8a7477]">{dish.desc}</p>
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <span className="text-sm font-extrabold text-chaskaa-600">{inr(dish.price)}</span>
          <button onClick={() => addToCart(dish)} className="rounded-lg border border-chaskaa-300 bg-chaskaa-50 px-2.5 py-1.5 text-[10px] font-extrabold text-chaskaa-700 transition hover:bg-chaskaa-600 hover:text-white">ADD +</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Home ---------------- */
export function CustomerHome() {
  const navigate = useNavigate();
  const [segment, setSegment] = useState('Student');
  const plans = tiffinPlansCustomer.filter((p) => p.segment === segment);
  return (
    <div className="fade-in">
      <button onClick={() => navigate('/customer/profile')} className="mb-4 flex w-full items-center gap-3 rounded-2xl border border-[#f3e1de] bg-white p-3 text-left shadow-card active:scale-[0.99] sm:mb-5 sm:p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-chaskaa-50 text-chaskaa-600"><Icon name="MapPin" size={19} /></span>
        <div className="min-w-0 flex-1"><p className="text-[10px] font-bold uppercase tracking-wide text-chaskaa-600">Deliver to</p><p className="truncate text-sm font-bold text-[#4a3438]">Sushant Golf City, Lucknow – 226030</p></div>
        <span className="shrink-0 text-xs font-bold text-chaskaa-600">Change</span>
      </button>

      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {customerBanners.map((b) => (
          <button key={b.id} onClick={() => navigate(b.id === 2 || b.id === 3 ? '/customer/tiffin' : '/customer/restaurants')}
            className="group relative min-h-[150px] overflow-hidden rounded-2xl p-4 text-left text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-float sm:p-5">
            <img src={bannerImages[b.id]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#51010e]/95 via-[#730216]/80 to-[#b00528]/30" />
            <span className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />
            <p className="relative text-base font-extrabold leading-tight sm:text-lg">{b.title}</p>
            <p className="relative mt-1 text-[11px] text-white/80">{b.sub}</p>
            <span className="relative mt-4 inline-flex items-center gap-1 text-[11px] font-bold">Explore <Icon name="ArrowRight" size={13} /></span>
          </button>
        ))}
      </div>

      <Section title="What's on your mind?" action={<button className="text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/restaurants')}>See all →</button>}>
        <div className="no-scrollbar -mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2 sm:gap-4">
          {categories.map((c) => (
            <button key={c.name} onClick={() => navigate(`/customer/restaurants?category=${encodeURIComponent(c.name)}`)} className="group flex w-[76px] shrink-0 flex-col items-center gap-2 sm:w-[92px]">
              <div className="relative">
                <img src={categoryImages[c.name]} alt={c.name} loading="lazy" className="h-[72px] w-[72px] rounded-full border-2 border-[#f6e6e2] object-cover shadow-sm transition duration-300 group-hover:scale-105 group-hover:border-chaskaa-300 sm:h-[84px] sm:w-[84px]" />
                <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-white text-chaskaa-600 shadow ring-1 ring-[#f0e2df]"><Icon name="ChevronRight" size={12} /></span>
              </div>
              <span className="text-center text-[11px] font-bold leading-tight text-[#5b4548]">{c.name}</span>
            </button>
          ))}
        </div>
      </Section>

      <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-wine-800 via-wine-700 to-chaskaa-700 p-6 text-white shadow-float">
        <img src="/img/hero-tiffin.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#51010e]/95 via-[#730216]/80 to-[#b00528]/45" />
        <div className="relative z-10 grid gap-6 xl:grid-cols-[1fr_360px] xl:items-center">
          <div>
            <Badge className="!bg-white/15 !text-white">TIFFIN SERVICE</Badge>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">Healthy. Home Style. On Time.</h2>
            <p className="mt-1 max-w-xl text-xs text-white/75">Daily, weekly & monthly tiffin plans for students and corporate teams. Fresh meals, zero hassle.</p>
            <div className="mt-5 flex flex-wrap gap-4">{[['25-30 min', 'Delivery'], ['4.8 ★', 'Rating'], ['₹89', 'Starting / meal']].map(([v, l]) => <div key={l}><p className="text-lg font-extrabold">{v}</p><p className="text-[10px] text-white/60">{l}</p></div>)}</div>
            <button onClick={() => navigate('/customer/tiffin')} className="mt-5 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-chaskaa-700 shadow-lg transition hover:-translate-y-0.5">Subscribe Now →</button>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {['Student — Affordable & Nutritious Meal Plans', 'Corporate — Premium & Hygienic Meal Plans'].map((t, i) => (
                <button key={t} onClick={() => { setSegment(i ? 'Corporate' : 'Student'); navigate('/customer/tiffin'); }} className="flex items-center gap-3 rounded-xl bg-white/10 p-3 text-left ring-1 ring-white/15 backdrop-blur transition hover:bg-white/20">
                  <img src={i ? planImages.Corporate : planImages.Student} alt="" loading="lazy" className="h-10 w-10 rounded-lg object-cover" />
                  <span className="flex-1 text-[11px] font-bold">{t}</span><Icon name="ArrowRight" size={15} />
                </button>
              ))}
            </div>
          </div>
          <div className="relative hidden h-72 overflow-hidden rounded-2xl ring-1 ring-white/25 xl:block">
            <img src="/img/hero-tiffin.jpg" alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-[#51010e]/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-white/95 px-3 py-2 text-[#2b1d20] shadow-lg">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-chaskaa-50 text-chaskaa-600"><Icon name="LunchBox" size={16} /></span>
              <span><span className="block text-[11px] font-extrabold">12,400+ meals</span><span className="block text-[10px] text-[#8a7477]">delivered fresh today</span></span>
            </div>
          </div>
        </div>
      </section>

      <Section title="Popular tiffin plans" action={<button className="text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/tiffin')}>View All →</button>}>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {plans.slice(0, 5).map((p) => <PlanCard key={p.id} plan={p} />)}
        </div>
      </Section>

      <Section title="Best sellers near you" action={<button className="text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/restaurants')}>Explore menu →</button>}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {popularDishes.map((d) => <DishCard key={d.id} dish={d} />)}
        </div>
      </Section>

      <Section title="Order Food Online" action={<button className="text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/restaurants')}>See All →</button>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
          {restaurants.map((r) => <RestaurantCard key={r.id} r={r} />)}
        </div>
      </Section>

      <Section title="Offers for you">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {offerCoupons.map((c) => (
            <button key={c.code} onClick={() => navigate('/customer/restaurants')} className="group flex overflow-hidden rounded-2xl border border-[#f6e4ea] bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-float">
              <img src={c.img} alt="" loading="lazy" className={`h-24 w-24 shrink-0 object-cover bg-gradient-to-br ${c.tone}`} />
              <span className="min-w-0 flex-1 p-3">
                <span className="block text-[10px] font-extrabold tracking-wide text-chaskaa-600">{c.code}</span>
                <span className="mt-0.5 block text-xs font-extrabold text-[#2b1d20]">{c.title}</span>
                <span className="mt-0.5 block text-[10px] text-[#8a7477]">{c.sub}</span>
              </span>
              <span className="grid w-8 shrink-0 place-items-center text-chaskaa-500"><Icon name="ChevronRight" size={16} /></span>
            </button>
          ))}
        </div>
      </Section>

      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[['ShieldCheck', 'Hygienic kitchens', 'Sealed packs, FSSAI partners'], ['Clock', 'On-time delivery', 'Hot food, every single time'], ['ChefHat', 'Home-style taste', 'Freshly cooked, never frozen'], ['Wallet', 'Pocket friendly', 'Plans starting at ₹89/day']].map(([icon, title, sub]) => (
          <div key={title} className="flex items-center gap-3 rounded-2xl border border-[#f3e1de] bg-white p-3.5 shadow-card">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-chaskaa-50 text-chaskaa-600"><Icon name={icon} size={18} /></span>
            <span className="min-w-0"><span className="block text-xs font-extrabold text-[#2b1d20]">{title}</span><span className="block truncate text-[10px] text-[#8a7477]">{sub}</span></span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlanCard({ plan }) {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate(`/customer/plans/${plan.id}`)} className="group overflow-hidden rounded-2xl border border-[#f6e4ea] bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:border-chaskaa-300 hover:shadow-float">
      <div className="relative h-24 overflow-hidden">
        <img src={plan.image || (plan.segment === 'Student' ? planImages.Student : planImages.Corporate)} alt={plan.name} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#51010e]/60 to-transparent" />
        <span className="absolute bottom-2 left-3 text-sm font-extrabold text-white">{plan.name}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between"><span className={`chip ${plan.segment === 'Student' ? 'bg-amber-50 text-amber-700' : 'bg-violet-50 text-violet-700'}`}>{plan.segment}</span><span className="chip bg-chaskaa-50 text-chaskaa-700">{plan.badge}</span></div>
        <p className="mt-3 text-xs text-[#8a7477]">{plan.duration} · {plan.meals}</p>
      <p className="mt-3 text-2xl font-extrabold text-chaskaa-600">₹{plan.price}<span className="text-[11px] font-semibold text-[#8a7477]"> {plan.unit}</span></p>
      <div className="mt-3 flex flex-wrap gap-1.5">{plan.highlights.slice(0, 2).map((h) => <span key={h} className="rounded-full bg-[#fdf2f4] px-2 py-1 text-[10px] font-semibold text-[#8a7477]">{h}</span>)}</div>
      <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-chaskaa-600 group-hover:gap-2">View details <Icon name="ArrowRight" size={13} /></span>
      </div>
    </button>
  );
}

function RestaurantCard({ r }) {
  const navigate = useNavigate();
  return (
    <button onClick={() => navigate(`/customer/restaurants/${r.id}`)} className="group overflow-hidden rounded-2xl border border-[#f6e4ea] bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-float">
      <div className="relative h-40 overflow-hidden">
        <img src={restaurantImage(r)} alt={r.name} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#51010e]/75 via-transparent to-transparent" />
        <span className="absolute bottom-2 left-3 text-3xl font-black text-white drop-shadow">{r.logo}</span>
        <span className="absolute bottom-2 right-2 rounded-lg bg-white/95 px-2 py-1 text-[10px] font-extrabold text-[#2b1d20]">{r.eta}</span>
      </div>
      <div className="p-3.5">
        <div className="flex items-center justify-between"><p className="text-sm font-extrabold text-[#2b1d20]">{r.name}</p><span className="flex items-center gap-0.5 text-[11px] font-bold text-emerald-700"><Icon name="Star" size={12} className="fill-emerald-500 text-emerald-500" />{r.rating}</span></div>
        <p className="mt-0.5 truncate text-[10px] text-[#9b888b]">{r.tags}</p>
        <p className="mt-2 text-[10px] font-bold text-chaskaa-600">{r.offer}</p>
        <div className="mt-2 flex items-center justify-between text-[10px] text-[#8a7477]"><span>{r.distance}</span><span>{r.price}</span></div>
      </div>
    </button>
  );
}

/* ---------------- Tiffin Service ---------------- */
export function TiffinService() {
  const [segment, setSegment] = useState('Student');
  const plans = tiffinPlansCustomer.filter((p) => p.segment === segment);
  return (
    <div className="fade-in">
      <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-r from-wine-800 to-chaskaa-700 p-6 text-white">
        <img src="/img/hero-tiffin.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#51010e]/95 via-[#730216]/80 to-[#b00528]/45" />
        <div className="relative">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/60">Tiffin Service</p>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Healthy Hygienic · Homemade</h1>
        <p className="mt-1 text-xs text-white/75">Fresh & pocket-friendly meal plans for every day.</p>
        </div>
      </div>
      <div className="mb-6 grid grid-cols-2 gap-3">
        {[['Student', 'Affordable & Nutritious Meal Plans', 'LunchBox'], ['Corporate', 'Premium & Hygienic Meal Plans', 'Store']].map(([name, desc, icon]) => (
          <button key={name} onClick={() => setSegment(name)} className={`rounded-2xl border-2 p-4 text-left transition ${segment === name ? 'border-chaskaa-500 bg-chaskaa-50 shadow-card' : 'border-[#f6e4ea] bg-white hover:border-chaskaa-200'}`}>
            <img src={name === 'Student' ? planImages.Student : planImages.Corporate} alt="" className={`h-10 w-10 rounded-xl object-cover ${segment === name ? 'ring-2 ring-white/60' : ''}`} />
            <p className="mt-3 text-sm font-extrabold text-[#2b1d20]">{name}</p>
            <p className="mt-0.5 text-[10px] text-[#8a7477]">{desc}</p>
          </button>
        ))}
      </div>

      <Section title={`${segment} Tiffin Plans`} action={<span className="text-xs font-bold text-[#8a7477]">{plans.length} plans available</span>}>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">{plans.map((p) => <PlanCard key={p.id} plan={p} />)}</div>
      </Section>

      <Section title="How It Works">
        <div className="grid gap-3 sm:grid-cols-4">
          {[['Choose Your Plan', 'LunchBox'], ['Select Duration', 'CalendarDays'], ['Make Payment', 'CreditCard'], ['Get Daily Tiffin', 'Package']].map(([t, icon], i) => (
            <div key={t} className="rounded-2xl border border-[#f6e4ea] bg-white p-4 text-center">
              <span className="mx-auto grid h-11 w-11 place-items-center rounded-full bg-chaskaa-50 text-chaskaa-600"><Icon name={icon} size={19} /></span>
              <p className="mt-3 text-xs font-extrabold text-[#2b1d20]">{i + 1}. {t}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Sample Weekly Menu">
        <div className="grid gap-2 sm:hidden">
          {weeklyMenu.map((m) => (
            <div key={m.day} className="rounded-2xl border border-[#f6e4ea] bg-white p-3 shadow-card">
              <p className="mb-2 text-xs font-extrabold text-chaskaa-700">{m.day}</p>
              {[['Lunch', m.lunch], ['Dinner', m.dinner]].map(([meal, text]) => (
                <div key={meal} className="mt-1.5 flex items-center gap-2 rounded-xl bg-[#fdf7f6] p-2">
                  <img src={dishImage(text)} alt="" loading="lazy" className="h-9 w-9 shrink-0 rounded-lg object-cover" />
                  <span className="min-w-0 flex-1"><span className="block text-[9px] font-bold uppercase tracking-wide text-[#a89598]">{meal}</span><span className="block truncate text-[11px] font-bold text-[#4a3438]">{text}</span></span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="hidden overflow-x-auto rounded-2xl border border-[#f6e4ea] bg-white sm:block">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="bg-[#fdf2f4] text-[#8a7477]"><tr><th className="p-3">Day</th><th className="p-3">Lunch</th><th className="p-3">Dinner</th></tr></thead>
            <tbody className="divide-y divide-[#f6eae7]">{weeklyMenu.map((m) => <tr key={m.day}><td className="p-3 font-extrabold text-chaskaa-700">{m.day}</td><td className="p-3"><span className="flex items-center gap-2 text-[#4a3438]"><img src={dishImage(m.lunch)} alt="" loading="lazy" className="h-8 w-8 shrink-0 rounded-md object-cover" />{m.lunch}</span></td><td className="p-3"><span className="flex items-center gap-2 text-[#4a3438]"><img src={dishImage(m.dinner)} alt="" loading="lazy" className="h-8 w-8 shrink-0 rounded-md object-cover" />{m.dinner}</span></td></tr>)}</tbody>
          </table>
        </div>
      </Section>
    </div>
  );
}

/* ---------------- Plan Detail ---------------- */
export function PlanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { subscribeToPlan, address } = useApp();
  const plan = tiffinPlansCustomer.find((p) => p.id === id) || tiffinPlansCustomer[2];
  const [team, setTeam] = useState(10);
  const [start, setStart] = useState('18 Nov 2026');
  const subscribe = () => {
    subscribeToPlan({ id: `SUB-${Date.now()}`, plan: plan.name, vendor: plan.segment === 'Student' ? 'Bhojan Homes' : 'Corporate Meals Co.', duration: plan.duration, meals: plan.meals, price: plan.price * (plan.segment === 'Corporate' ? team : 1), start, end: '17 Dec 2026', status: 'Active', paused: 0 });
    navigate('/customer/subscriptions');
  };
  return (
    <div className="fade-in">
      <button className="mb-4 flex items-center gap-1 text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/tiffin')}><Icon name="ArrowLeft" size={14} /> All plans</button>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-wine-800 to-chaskaa-700 p-6 text-white">
            <img src={plan.image || (plan.segment === 'Student' ? planImages.Student : planImages.Corporate)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
            <span className="absolute inset-0 bg-gradient-to-r from-[#51010e]/95 via-[#730216]/75 to-[#b00528]/45" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2"><Badge className="!bg-white/15 !text-white">{plan.segment} TIFFIN</Badge><Badge className="!bg-white/15 !text-white">{plan.badge}</Badge></div>
              <h1 className="mt-4 text-3xl font-extrabold">{plan.name} Tiffin Plan</h1>
              <p className="mt-1 text-sm text-white/75">{plan.duration} · {plan.meals}</p>
              <p className="mt-5 text-4xl font-extrabold">₹{plan.price.toLocaleString('en-IN')} <span className="text-sm font-semibold text-white/70">{plan.unit}</span></p>
            </div>
          </div>
          <Section title="Plan Inclusions"><div className="grid gap-3 sm:grid-cols-2">{plan.highlights.map((h) => <div key={h} className="flex items-center gap-3 rounded-xl border border-[#f6e4ea] bg-white p-4"><span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-50 text-emerald-600"><Icon name="Check" size={16} /></span><span className="text-xs font-bold text-[#4a3438]">{h}</span></div>)}</div></Section>
          <Section title="Sample Weekly Menu">
            <div className="grid gap-2 sm:grid-cols-2">{plan.menu.map((m) => <div key={m} className="flex items-center gap-2 rounded-xl bg-white p-2 text-xs font-semibold text-[#4a3438] shadow-card"><img src={dishImage(m)} alt="" loading="lazy" className="h-8 w-8 shrink-0 rounded-md object-cover" /><Icon name="CheckCircle2" size={15} className="text-chaskaa-500" /> {m}</div>)}</div>
          </Section>
        </div>
        <div className="space-y-4">
          <div className="card p-5">
            <p className="mb-4 text-sm font-extrabold text-[#2b1d20]">Customize your plan</p>
            <label className="block"><span className="label">Delivery address</span><div className="rounded-xl border border-[#eadddd] p-3 text-xs text-[#4a3438]">{address.line}, {address.city} – {address.pincode}</div></label>
            <label className="mt-4 block"><span className="label">Start date</span><input className="input" value={start} onChange={(e) => setStart(e.target.value)} /></label>
            {plan.segment === 'Corporate' && <label className="mt-4 block"><span className="label">Team size</span><input className="input" type="number" min="5" value={team} onChange={(e) => setTeam(Number(e.target.value))} /><span className="mt-1 block text-[10px] text-[#8a7477]">Minimum 5 members for corporate plans</span></label>}
            <div className="mt-5 space-y-2 rounded-xl bg-[#fdf2f4] p-3 text-xs">
              <div className="flex justify-between"><span className="text-[#8a7477]">Plan price</span><b>{inr(plan.price * (plan.segment === 'Corporate' ? team : 1))}</b></div>
              <div className="flex justify-between"><span className="text-[#8a7477]">Delivery</span><b className="text-emerald-600">FREE</b></div>
              <div className="flex justify-between border-t border-[#eddcd8] pt-2 text-sm"><span className="font-bold">Total</span><b className="text-chaskaa-600">{inr(plan.price * (plan.segment === 'Corporate' ? team : 1))}</b></div>
            </div>
            <button className="btn-primary mt-5 w-full !py-3" onClick={subscribe}>Subscribe Now · {inr(plan.price * (plan.segment === 'Corporate' ? team : 1))}</button>
          </div>
          <div className="card p-5 text-xs text-[#8a7477]"><p className="font-extrabold text-[#2b1d20]">Flexible & safe</p><p className="mt-2">Pause or resume anytime before cutoff. Clean kitchens, sealed packs and on-time delivery guaranteed.</p></div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Restaurants ---------------- */
function matchText(hay, needle) {
  return hay.toLowerCase().includes(needle.toLowerCase());
}

function itemMatchesCategory(item, category, subcategory) {
  const name = (item.name || '').toLowerCase();
  const cat = (item.category || '').toLowerCase();
  const text = name + ' ' + cat;
  const c = (category || '').toLowerCase();
  const s = (subcategory || '').toLowerCase();

  const categoryOk = (() => {
    if (!c || c === 'all') return true;
    if (c === 'tiffin') return text.includes('thali') || text.includes('tiffin') || text.includes('bowl') || text.includes('meal');
    if (c === 'north indian') return ['main course','thali','breads','rice','bowl'].includes(cat) || text.includes('paneer') || text.includes('dal') || text.includes('chole') || text.includes('rajma') || text.includes('roti') || text.includes('naan') || text.includes('paratha');
    if (c === 'fast food') return ['fast food','snacks','pizza','rolls'].includes(cat) || text.includes('burger') || text.includes('fries') || text.includes('samosa');
    if (c === 'desserts') return ['desserts','ice cream'].includes(cat) || text.includes('gulab') || text.includes('cake') || text.includes('ice cream');
    if (c === 'beverages') return cat === 'beverages' || text.includes('lemonade') || text.includes('coffee') || text.includes('tea') || text.includes('shake');
    if (c === 'south indian') return cat === 'south indian' || cat === 'breakfast' || text.includes('dosa') || text.includes('idli') || text.includes('uttapam') || text.includes('sambar');
    if (c === 'rolls') return cat === 'rolls' || text.includes('roll');
    if (c === 'pizza') return cat === 'pizza' || text.includes('pizza');
    if (c === 'biryani') return cat === 'biryani' || cat === 'rice' && (text.includes('biryani') || text.includes('pulao')) || text.includes('biryani') || text.includes('pulao');
    if (c === 'chinese') return cat === 'chinese' || text.includes('noodles') || text.includes('manchurian') || text.includes('fried rice') || text.includes('hakka');
    if (c === 'ice cream') return text.includes('ice cream') || text.includes('kulfi') || text.includes('sundae');
    return cat === c || text.includes(c);
  })();
  if (!categoryOk) return false;
  if (!s || s === 'all') return true;

  const subMap = {
    'veg thali': ['thali'],
    'rajdhani thali': ['rajdhani'],
    'dal rice thali': ['dal', 'rice'],
    'tiffin thali': ['thali', 'bowl'],
    'paneer': ['paneer'],
    'dal & curry': ['dal', 'curry', 'masala', 'rajma', 'chole', 'mix veg'],
    'rice': ['rice', 'pulao', 'biryani'],
    'breads': ['roti', 'naan', 'paratha', 'bread', 'bhature'],
    'chole & rajma': ['chole', 'rajma'],
    'noodles': ['noodles', 'hakka'],
    'fried rice': ['fried rice'],
    'manchurian': ['manchurian'],
    'chilli snacks': ['chilli'],
    'veg biryani': ['biryani'],
    'hyderabadi biryani': ['hyderabadi', 'biryani'],
    'pulao': ['pulao'],
    'burger': ['burger'],
    'fries': ['fries'],
    'snacks': ['samosa', 'puri', 'chaat', 'fries', 'snack'],
    'street style': ['chaat', 'puri', 'samosa', 'roll'],
    'veg pizza': ['pizza'],
    'cheese pizza': ['cheese', 'pizza'],
    'paneer pizza': ['paneer', 'pizza'],
    'dosa': ['dosa'],
    'idli': ['idli'],
    'uttapam': ['uttapam'],
    'breakfast combo': ['combo', 'idli', 'dosa'],
    'paneer roll': ['paneer', 'roll'],
    'veg roll': ['veg roll', 'spring roll', 'roll'],
    'kathi roll': ['kathi', 'roll'],
    'cold drinks': ['cold', 'coffee', 'lemonade'],
    'lemonade': ['lemonade', 'nimbu'],
    'tea & coffee': ['tea', 'coffee'],
    'shakes': ['shake'],
    'gulab jamun': ['gulab'],
    'cake': ['cake'],
    'sweets': ['gulab', 'jamun', 'sweet'],
    'scoop': ['ice cream'],
    'sundae': ['sundae'],
    'kulfi': ['kulfi'],
    'daily meal': ['thali', 'bowl'],
    'lunch': ['thali', 'bowl', 'rice'],
    'dinner': ['thali', 'bowl'],
    'monthly plans': [],
  };
  const keys = subMap[s] || [s];
  if (keys.length === 0) return true; // monthly plans etc handled separately
  return keys.some((k) => text.includes(k));
}

export function Restaurants() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get('q') || '');
  const activeCategory = params.get('category') || 'All';
  const activeSub = params.get('sub') || 'All';

  useEffect(() => { setQ(params.get('q') || ''); }, [params]);

  const activeSubs = activeCategory !== 'All' ? (categoryCatalog[activeCategory]?.subcategories || ['All']) : [];

  const selectCategory = (name) => {
    const next = new URLSearchParams(params);
    if (!name || name === 'All') { next.delete('category'); next.delete('sub'); }
    else { next.set('category', name); next.delete('sub'); }
    setParams(next);
  };
  const selectSub = (name) => {
    const next = new URLSearchParams(params);
    if (!name || name === 'All') next.delete('sub'); else next.set('sub', name);
    setParams(next);
  };
  const onSearch = (value) => {
    setQ(value);
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('q', value.trim()); else next.delete('q');
    setParams(next, { replace: true });
  };
  const clearAll = () => { setQ(''); setParams({}); };

  const list = useMemo(() => restaurants.filter((r) => {
    const hay = (r.name + ' ' + r.tags + ' ' + r.menu.map((m) => m.name + ' ' + m.category).join(' ')).toLowerCase();
    const qOk = !q.trim() || hay.includes(q.toLowerCase());
    if (!qOk) return false;
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Tiffin') return r.tags.toLowerCase().includes('tiffin') || r.menu.some((m) => m.name.toLowerCase().includes('thali') || (m.category || '').toLowerCase() === 'bowl');
    return r.menu.some((m) => itemMatchesCategory(m, activeCategory, activeSub));
  }), [q, activeCategory, activeSub]);

  const matchedDishes = useMemo(() => {
    if (activeCategory === 'All' && !q.trim()) return [];
    const out = [];
    for (const r of restaurants) {
      for (const m of r.menu) {
        const qOk = !q.trim() || (m.name + ' ' + m.category + ' ' + r.name).toLowerCase().includes(q.toLowerCase());
        const cOk = activeCategory === 'All' ? true : itemMatchesCategory(m, activeCategory, activeSub);
        if (qOk && cOk) out.push({ ...m, vendor: r.name, vendorId: r.id });
      }
    }
    return out;
  }, [q, activeCategory, activeSub]);

  const showTiffinPlans = activeCategory === 'Tiffin' && (activeSub === 'All' || activeSub === 'Monthly Plans');
  const visibleDishes = matchedDishes.slice(0, 12);

  return (
    <div className="fade-in">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[11px] font-bold text-[#8a7477]">
            <button onClick={() => navigate('/customer')} className="hover:text-chaskaa-600">Home</button>
            <Icon name="ChevronRight" size={12} />
            <span className="text-chaskaa-700">{activeCategory === 'All' ? 'Food' : activeCategory}</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#2b1d20]">{activeCategory === 'All' ? 'Order food near you' : activeCategory}</h1>
          <p className="text-xs text-[#8a7477]">Sushant Golf City, Lucknow • {list.length} restaurants{activeSub !== 'All' ? ' • ' + activeSub : ''}</p>
        </div>
        {(activeCategory !== 'All' || q.trim() || activeSub !== 'All') && <button onClick={clearAll} className="rounded-full border border-[#ecdedd] bg-white px-3 py-2 text-xs font-bold text-chaskaa-600 hover:bg-chaskaa-50">Clear filters</button>}
      </div>

      <div className="relative mb-5">
        <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b09b9d]" />
        <input className="input pl-9" value={q} onChange={(e) => onSearch(e.target.value)} placeholder={activeCategory !== 'All' ? ('Search in ' + activeCategory + '...') : 'Search for restaurants or dishes...'} />
        {q && <button onClick={() => onSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#b09b9d] hover:text-[#6d585b]"><Icon name="X" size={15} /></button>}
      </div>

      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#2b1d20]">What\'s on your mind?</h2>
          <span className="text-[11px] text-[#8a7477]">Tap a category</span>
        </div>
        <div className="no-scrollbar -mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-2">
          {[{ name: 'All', icon: 'LayoutGrid', image: null }, ...categories.map((c) => ({ ...c, image: categoryImages[c.name] }))].map((c) => {
            const active = activeCategory === c.name;
            return (
              <button key={c.name} onClick={() => selectCategory(c.name)} className="group flex w-[74px] shrink-0 flex-col items-center gap-2 sm:w-[86px]">
                <div className={'relative rounded-full p-[3px] transition ' + (active ? 'bg-gradient-to-br from-chaskaa-500 to-amber-400 shadow-card' : 'bg-transparent')}>
                  <div className={'rounded-full bg-white p-[2px] ' + (active ? '' : 'ring-1 ring-[#efe2df]')}>
                    {c.image ? (
                      <img src={c.image} alt={c.name} loading="lazy" className={'h-[62px] w-[62px] rounded-full object-cover transition duration-300 group-hover:scale-105 sm:h-[72px] sm:w-[72px] ' + (active ? '' : 'opacity-95')} />
                    ) : (
                      <span className={'grid h-[62px] w-[62px] place-items-center rounded-full sm:h-[72px] sm:w-[72px] ' + (active ? 'bg-chaskaa-50 text-chaskaa-700' : 'bg-[#fff7f5] text-[#8a7477]')}><Icon name="LayoutGrid" size={24} /></span>
                    )}
                  </div>
                  {active && <span className="absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full bg-chaskaa-600 text-white ring-2 ring-white"><Icon name="Check" size={10} /></span>}
                </div>
                <span className={'text-center text-[11px] font-bold leading-tight ' + (active ? 'text-chaskaa-700' : 'text-[#5b4548]')}>{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {activeCategory !== 'All' && (
        <div className="mb-6 rounded-2xl border border-[#f2e2de] bg-white p-4 shadow-card sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img src={categoryImages[activeCategory]} alt={activeCategory} className="h-12 w-12 rounded-xl object-cover ring-1 ring-[#f0e2df]" />
              <div>
                <p className="text-sm font-extrabold text-[#2b1d20]">{activeCategory} sub-categories</p>
                <p className="text-[11px] text-[#8a7477]">Sub-category choose karo — dishes aur restaurants turant filter honge.</p>
              </div>
            </div>
            <Badge tone="chaskaa">{Math.max(0, activeSubs.length - 1)} options</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {activeSubs.map((sub) => {
              const active = activeSub === sub;
              return (
                <button key={sub} onClick={() => selectSub(sub)} className={'rounded-full px-4 py-2 text-xs font-bold transition ' + (active ? 'bg-chaskaa-600 text-white shadow-card' : 'border border-[#eadfdd] bg-[#fffaf9] text-[#6d585b] hover:border-chaskaa-300 hover:bg-chaskaa-50')}>
                  {sub}
                </button>
              );
            })}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {activeSubs.filter((x) => x !== 'All').slice(0, 6).map((sub) => {
              const active = activeSub === sub;
              const sample = matchedDishes.find((d) => itemMatchesCategory(d, activeCategory, sub)) || matchedDishes[0];
              const img = sample ? dishImage(sample.name, sample.category) : (categoryImages[activeCategory] || '/img/hero-food.jpg');
              return (
                <button key={sub} onClick={() => selectSub(sub)} className={'group overflow-hidden rounded-2xl border text-left transition hover:-translate-y-0.5 hover:shadow-card ' + (active ? 'border-chaskaa-400 bg-chaskaa-50/40 ring-1 ring-chaskaa-200' : 'border-[#f1e4e2] bg-[#fffaf9]')}>
                  <div className="relative h-24 overflow-hidden bg-[#f8efed]">
                    <img src={img} alt={sub} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    {active && <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-chaskaa-600 text-white shadow"><Icon name="Check" size={13} /></span>}
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[11px] font-extrabold text-[#2b1d20]">{sub}</p>
                    <p className="mt-0.5 text-[10px] text-[#8a7477]">{active ? 'Selected' : 'Explore'}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeCategory !== 'All' && !showTiffinPlans && (
        <Section title={(activeSub !== 'All' ? activeSub : activeCategory) + ' items'} action={<span className="text-[11px] text-[#8a7477]">{matchedDishes.length} items found</span>}>
          {visibleDishes.length ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {visibleDishes.map((d) => (
                <button key={d.vendorId + '-' + d.id} onClick={() => navigate('/customer/restaurants/' + d.vendorId)} className="group overflow-hidden rounded-2xl border border-[#f6e4ea] bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-float">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={dishImage(d.name, d.category)} alt={d.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    <span className="absolute left-2 top-2 rounded-lg bg-white/95 px-2 py-1 text-[10px] font-bold text-[#5b4548] shadow-sm">{d.category}</span>
                  </div>
                  <div className="p-3">
                    <p className="truncate text-xs font-extrabold text-[#2b1d20]">{d.name}</p>
                    <p className="mt-0.5 truncate text-[10px] text-[#8a7477]">by {d.vendor}</p>
                    <div className="mt-2 flex items-center justify-between gap-2"><span className="text-sm font-extrabold text-chaskaa-600">{inr(d.price)}</span><span className="rounded-lg border border-chaskaa-200 bg-chaskaa-50 px-2 py-1 text-[10px] font-extrabold text-chaskaa-700 group-hover:bg-chaskaa-600 group-hover:text-white">View</span></div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="card p-8 text-center"><p className="text-sm font-bold text-[#2b1d20]">Is sub-category me abhi item nahi mila</p><p className="mt-1 text-xs text-[#8a7477]">Koi aur sub-category select karo ya filters clear karo.</p></div>
          )}
        </Section>
      )}

      {showTiffinPlans && (
        <Section title="Tiffin plans" action={<button className="text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/tiffin')}>Open tiffin page →</button>}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {tiffinPlansCustomer.slice(0, 4).map((p) => (
              <button key={p.id} onClick={() => navigate('/customer/plans/' + p.id)} className="card overflow-hidden p-0 text-left transition hover:-translate-y-0.5 hover:shadow-float">
                <img src={planImages[p.segment] || planImages.Student} alt={p.name} className="h-32 w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2"><p className="text-sm font-extrabold text-[#2b1d20]">{p.name}</p><Badge tone={p.segment === 'Student' ? 'blue' : 'amber'}>{p.segment}</Badge></div>
                  <p className="mt-1 text-[11px] text-[#8a7477]">{p.meals} • {p.duration}</p>
                  <p className="mt-3 text-lg font-extrabold text-chaskaa-600">{inr(p.price)}<span className="text-[11px] font-semibold text-[#8a7477]"> {p.unit}</span></p>
                </div>
              </button>
            ))}
          </div>
        </Section>
      )}

      <Section title={activeCategory === 'All' ? 'Restaurants to explore' : ('Restaurants serving ' + (activeSub !== 'All' ? activeSub : activeCategory))} action={<span className="text-[11px] text-[#8a7477]">{list.length} results</span>}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">{list.map((r) => <RestaurantCard key={r.id} r={r} />)}</div>
        {!list.length && <div className="card mt-4 p-10 text-center"><p className="text-sm font-bold text-[#2b1d20]">No restaurants found</p><p className="mt-1 text-xs text-[#8a7477]">Try a different sub-category or clear filters.</p><button className="btn-soft mt-4" onClick={clearAll}>Clear filters</button></div>}
      </Section>

      <button onClick={() => navigate('/customer/tiffin')} className="relative mt-4 w-full overflow-hidden rounded-2xl bg-gradient-to-r from-wine-800 to-chaskaa-700 p-5 text-left text-white shadow-float">
        <img src="/img/hero-tiffin.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#51010e]/95 via-[#730216]/80 to-[#b00528]/45" />
        <div className="relative"><p className="text-lg font-extrabold">Looking for daily tiffin?</p><p className="mt-1 text-xs text-white/75">Explore student and corporate meal plans →</p></div>
      </button>
    </div>
  );
}
/* ---------------- Restaurant Detail ---------------- */
export function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const r = restaurants.find((x) => x.id === id) || restaurants[0];
  const [tab, setTab] = useState('Menu');
  return (
    <div className="fade-in">
      <div className="mb-5 flex items-center gap-2 text-xs font-bold text-chaskaa-600"><button onClick={() => navigate('/customer/restaurants')}><Icon name="ArrowLeft" size={14} /></button> All restaurants</div>
      <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-wine-800 to-chaskaa-700 p-6 text-white shadow-float">
        <img src={restaurantImage(r)} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <span className="absolute inset-0 bg-gradient-to-r from-[#51010e]/95 via-[#730216]/80 to-[#b00528]/45" />
        <div className="relative flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 text-2xl font-black backdrop-blur">{r.logo}</span><div><h1 className="text-2xl font-extrabold">{r.name}</h1><p className="text-xs text-white/80">{r.tags}</p><p className="mt-1 text-xs">{r.eta} · {r.distance} · ★ {r.rating} ({r.ratings})</p></div></div>
      </div>
      <div className="mb-5 flex gap-2">{['Menu', 'Offers', 'Tiffin Plans', 'About'].map((t) => <button key={t} onClick={() => setTab(t === 'Tiffin Plans' ? navigate('/customer/tiffin') : setTab(t))} className={`rounded-full px-4 py-2 text-xs font-bold ${tab === t ? 'bg-chaskaa-600 text-white' : 'border border-[#eadddd] bg-white text-[#6d585b]'}`}>{t}</button>)}</div>
      {tab === 'Offers' && <div className="card mb-5 p-5"><p className="font-extrabold">{r.offer}</p><p className="mt-1 text-xs text-[#8a7477]">Auto-applied at checkout where eligible.</p></div>}
      {tab === 'About' && <div className="card mb-5 p-5 text-xs leading-relaxed text-[#6d585b]">{r.name} is a trusted Chaskaa partner known for {r.tags.toLowerCase()}. All orders are packed hygienically and delivered fresh.</div>}
      {tab === 'Menu' && <Section title={`Menu (${r.menu.length})`}>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">{r.menu.map((m) => (
          <div key={m.id} className="flex gap-4 rounded-2xl border border-[#f6e4ea] bg-white p-3 shadow-card sm:p-4">
            <img src={dishImage(m.name, m.category)} alt={m.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24" />
            <div className="min-w-0 flex-1">
              <span className={`mb-1 inline-block h-3 w-3 rounded-sm border-2 ${m.veg ? 'border-emerald-600 bg-emerald-100' : 'border-rose-600 bg-rose-100'}`} />
              <p className="text-sm font-extrabold text-[#2b1d20]">{m.name}</p>
              <p className="mt-0.5 text-[11px] text-[#8a7477]">{m.desc}</p>
              <p className="mt-2 text-sm font-extrabold text-chaskaa-600">{inr(m.price)}</p>
            </div>
            <button onClick={() => addToCart({ ...m, vendor: r.name })} className="h-9 shrink-0 self-end rounded-xl border border-chaskaa-300 bg-chaskaa-50 px-4 text-xs font-extrabold text-chaskaa-700 transition hover:bg-chaskaa-600 hover:text-white">ADD +</button>
          </div>
        ))}</div>
      </Section>}
    </div>
  );
}

/* ---------------- Cart / Checkout ---------------- */
function Bill(items) {
  const subtotal = items.reduce((a, i) => a + i.price * i.qty, 0);
  const packing = items.length * 20;
  const delivery = 30;
  const discount = Math.min(100, Math.round(subtotal * 0.3));
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal + packing + delivery + tax - discount;
  return { subtotal, packing, delivery, discount, tax, total };
}

export function Cart() {
  const navigate = useNavigate();
  const { cart, updateCartQty, removeFromCart } = useApp();
  const b = Bill(cart);
  return (
    <div className="fade-in">
      <h1 className="mb-5 text-2xl font-extrabold text-[#2b1d20]">My Cart ({cart.reduce((a, c) => a + c.qty, 0)})</h1>
      {!cart.length ? <div className="card p-12 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-chaskaa-50 text-chaskaa-600"><Icon name="ShoppingBag" size={24} /></span><p className="mt-4 font-extrabold">Your cart is empty</p><p className="mt-1 text-xs text-[#8a7477]">Add items from a restaurant to get started.</p><button className="btn-primary mt-5" onClick={() => navigate('/customer/restaurants')}>Browse restaurants</button></div> : (
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="card min-w-0 p-5">
            <p className="mb-4 text-xs font-bold text-[#8a7477]">Items from {cart[0]?.vendor}</p>
            <div className="space-y-4">{cart.map((i) => (
              <div key={i.id} className="flex gap-3 border-b border-[#f6eae7] pb-4 last:border-0 sm:gap-4">
                <img src={dishImage(i.name, i.category)} alt={i.name} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0"><p className="text-sm font-extrabold">{i.name}</p><p className="text-[11px] text-[#8a7477]">{inr(i.price)} each</p></div>
                    <button className="shrink-0 text-[#b09b9d] hover:text-rose-600" onClick={() => removeFromCart(i.id)} aria-label="Remove item"><Icon name="Trash2" size={15} /></button>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 rounded-lg border border-[#eadddd] p-1"><button className="grid h-7 w-7 place-items-center rounded-md text-chaskaa-600 hover:bg-chaskaa-50" onClick={() => updateCartQty(i.id, i.qty - 1)} aria-label="Decrease quantity"><Icon name="Minus" size={14} /></button><span className="w-5 text-center text-xs font-extrabold">{i.qty}</span><button className="grid h-7 w-7 place-items-center rounded-md text-chaskaa-600 hover:bg-chaskaa-50" onClick={() => updateCartQty(i.id, i.qty + 1)} aria-label="Increase quantity"><Icon name="Plus" size={14} /></button></div>
                    <p className="text-sm font-extrabold">{inr(i.price * i.qty)}</p>
                  </div>
                </div>
              </div>
            ))}</div>
            <button className="mt-4 text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/restaurants')}>+ Add more items from this restaurant</button>
          </div>
          <div className="card h-fit min-w-0 p-5">
            <p className="mb-4 text-sm font-extrabold">Bill Details</p>
            <div className="space-y-2 text-xs">{[['Items Total', b.subtotal], ['Packing Charges', b.packing], ['Delivery Fee', b.delivery], ['Offer Discount (CHASKAA30)', -b.discount], ['Taxes (GST 5%)', b.tax]].map(([l, v]) => <div key={l} className="flex justify-between"><span className="text-[#8a7477]">{l}</span><b className={v < 0 ? 'text-emerald-600' : ''}>{v < 0 ? '−' : ''}{inr(Math.abs(v))}</b></div>)}</div>
            <div className="mt-4 flex justify-between border-t border-dashed border-[#eadddd] pt-4 text-sm font-extrabold"><span>Total Payable</span><span className="text-chaskaa-600">{inr(b.total)}</span></div>
            <div className="mt-3 rounded-lg bg-emerald-50 p-2 text-center text-[11px] font-bold text-emerald-700">You saved {inr(b.discount)} on this order 🎉</div>
            <button className="btn-primary mt-5 w-full !py-3" onClick={() => navigate('/customer/checkout')}>Proceed to Checkout →</button>
          </div>
        </div>
      )}
    </div>
  );
}

export function Checkout() {
  const navigate = useNavigate();
  const { cart, address, walletBalance, placeCustomerOrder } = useApp();
  const [method, setMethod] = useState('upi');
  const [offer, setOffer] = useState('CHASKAA30');
  const b = Bill(cart);
  if (!cart.length) return <div className="card p-12 text-center"><p className="font-extrabold">Nothing to checkout</p><button className="btn-primary mt-4" onClick={() => navigate('/customer/restaurants')}>Browse food</button></div>;
  const pay = () => {
    const id = 'CHS' + Math.floor(10000 + Math.random() * 89999);
    placeCustomerOrder({ id, type: 'Food Delivery', vendor: cart[0].vendor, items: cart.map((i) => `${i.name} x ${i.qty}`).join(', '), total: b.total, status: 'Placed', placed: 'Just now', eta: '25-30 min', rider: 'Assigning...', payment: method });
    navigate(`/customer/success/${id}`);
  };
  return (
    <div className="fade-in">
      <button className="mb-4 flex items-center gap-1 text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/cart')}><Icon name="ArrowLeft" size={14} /> Back to cart</button>
      <h1 className="mb-5 text-2xl font-extrabold text-[#2b1d20]">Checkout</h1>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          <div className="card p-5"><div className="flex items-start gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-chaskaa-50 text-chaskaa-600"><Icon name="MapPin" size={18} /></span><div className="flex-1"><p className="text-sm font-extrabold">Delivery Address</p><p className="mt-1 text-xs text-[#6d585b]">{address.line}, {address.city} – {address.pincode}</p><p className="mt-1 text-[11px] text-emerald-600">25–30 mins · 2.4 km</p></div><button className="text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/profile')}>Change</button></div></div>
          <div className="card p-5"><p className="text-sm font-extrabold">Apply Offers</p><div className="mt-3 flex items-center gap-3 rounded-xl border border-dashed border-chaskaa-300 bg-chaskaa-50/50 p-3"><span className="grid h-9 w-9 place-items-center rounded-lg bg-chaskaa-100 text-chaskaa-700"><Icon name="Gift" size={17} /></span><div className="flex-1"><p className="text-xs font-extrabold text-chaskaa-700">30% OFF up to ₹100</p><p className="text-[10px] text-[#8a7477]">Use code CHASKAA30</p></div><span className="text-[11px] font-extrabold text-emerald-600">Applied ✓</span></div></div>
          <div className="card p-5"><p className="mb-3 text-sm font-extrabold">Choose Payment Method</p><div className="space-y-2">{paymentMethods.map((m) => (
            <button key={m.id} onClick={() => setMethod(m.id)} className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition ${method === m.id ? 'border-chaskaa-400 bg-chaskaa-50' : 'border-[#f0e2df] hover:border-chaskaa-200'}`}>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-white text-chaskaa-600 shadow-sm"><Icon name={m.icon} size={17} /></span>
              <span className="flex-1"><span className="block text-xs font-extrabold">{m.name}{m.id === 'wallet' ? ` (₹${walletBalance})` : ''}</span><span className="block text-[10px] text-[#8a7477]">{m.sub}</span></span>
              <span className={`h-4 w-4 rounded-full border-4 ${method === m.id ? 'border-chaskaa-600 bg-white' : 'border-[#e5d7d4] bg-white'}`} />
            </button>
          ))}</div></div>
        </div>
        <div className="card h-fit p-5">
          <p className="mb-4 text-sm font-extrabold">Payment Summary</p>
          <div className="mb-4 flex flex-wrap gap-2 border-b border-[#f6eae7] pb-4">{cart.map((i) => <img key={i.id} src={dishImage(i.name, i.category)} alt={i.name} title={i.name} className="h-12 w-12 rounded-lg object-cover" />)}</div>
          <div className="space-y-2 text-xs">{[['Items Total', b.subtotal], ['Packing Charges', b.packing], ['Delivery Fee', b.delivery], [`Offer Discount (${offer})`, -b.discount], ['Taxes (GST 5%)', b.tax]].map(([l, v]) => <div key={l} className="flex justify-between"><span className="text-[#8a7477]">{l}</span><b className={v < 0 ? 'text-emerald-600' : ''}>{v < 0 ? '−' : ''}{inr(Math.abs(v))}</b></div>)}</div>
          <div className="mt-4 flex justify-between border-t border-dashed border-[#eadddd] pt-4 text-base font-extrabold"><span>Total Payable</span><span className="text-chaskaa-600">{inr(b.total)}</span></div>
          <button className="btn-primary mt-5 w-full !py-3" onClick={pay}>Pay {inr(b.total)} Now →</button>
          <p className="mt-3 text-center text-[10px] text-[#a89598]">🔒 Secure payments via Razorpay · UPI · Cards · Wallet</p>
        </div>
      </div>
    </div>
  );
}

export function OrderSuccess() {
  const { id } = useParams();
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-lg py-10 text-center fade-in">
      <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-emerald-50 text-emerald-600"><Icon name="CheckCircle2" size={52} /></span>
      <h1 className="mt-6 text-2xl font-extrabold text-[#2b1d20]">Order Placed Successfully!</h1>
      <p className="mt-2 text-sm text-[#8a7477]">Your order <b className="text-chaskaa-600">#{id}</b> has been placed. We're getting it ready fresh for you.</p>
      <div className="card mt-7 p-5 text-left">
        <img src="/img/hero-food.jpg" alt="" className="mb-4 h-28 w-full rounded-xl object-cover object-center" />
        <div className="flex justify-between text-xs"><span className="text-[#8a7477]">Order Type</span><b>Food Delivery</b></div>
        <div className="mt-3 flex justify-between text-xs"><span className="text-[#8a7477]">Estimated Delivery</span><b className="text-emerald-600">25–30 mins</b></div>
      </div>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
        <button className="btn-primary" onClick={() => navigate(`/customer/track/${id}`)}>Track Order Live →</button>
        <button className="btn-ghost" onClick={() => navigate('/customer')}>Back to Home</button>
      </div>
    </div>
  );
}

export function TrackOrder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const steps = [['Order Placed', '10:24 AM', true], ['Preparing', '10:41 AM', true], ['Out for Delivery', 'On the way', true], ['Delivered', 'Expected 10:55 AM', false]];
  return (
    <div className="fade-in">
      <button className="mb-4 flex items-center gap-1 text-xs font-bold text-chaskaa-600" onClick={() => navigate('/customer/orders')}><Icon name="ArrowLeft" size={14} /> My orders</button>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="card p-6">
          <Badge tone="amber" dot>Out for delivery</Badge>
          <h1 className="mt-3 text-xl font-extrabold">Track Order #{id}</h1>
          <p className="mt-1 text-xs text-[#8a7477]">Bhojan Homes · 2 items · ETA 25–30 min</p>
          <div className="mt-8 space-y-0">{steps.map(([label, time, done], i) => (
            <div key={label} className="flex gap-4 pb-7 last:pb-0"><div className="flex flex-col items-center"><span className={`grid h-6 w-6 place-items-center rounded-full ${done ? 'bg-emerald-500 text-white' : 'bg-[#eee1de] text-[#a89598]'}`}>{done ? <Icon name="Check" size={12} /> : <span className="h-1.5 w-1.5 rounded-full bg-current" />}</span>{i < steps.length - 1 && <span className="w-px flex-1 bg-[#eee1de]" />}</div><div><p className={`text-sm font-extrabold ${done ? 'text-[#2b1d20]' : 'text-[#a89598]'}`}>{label}</p><p className="text-[11px] text-[#8a7477]">{time}</p></div></div>
          ))}</div>
        </div>
        <div className="space-y-4">
          <div className="card p-5"><p className="text-sm font-extrabold">Delivery partner</p><div className="mt-4 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-chaskaa-100 text-sm font-extrabold text-chaskaa-700">RK</span><div><p className="text-sm font-extrabold">Rohit Kumar</p><p className="text-[11px] text-[#8a7477]">★ 4.8 · 1,240+ deliveries</p></div><button className="ml-auto rounded-lg bg-emerald-50 p-2 text-emerald-600"><Icon name="Phone" size={16} /></button></div></div>
          <div className="card overflow-hidden"><div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#f6e8d8] to-[#e8d9c8] text-[#8a7477]"><div className="text-center"><Icon name="MapPin" size={26} className="mx-auto text-chaskaa-600" /><p className="mt-2 text-xs font-bold">Live tracking map</p><p className="text-[10px]">Rider is 1.2 km away</p></div></div><div className="p-4 text-xs text-[#8a7477]">Your order is on the way! Rider has picked up your food.</div></div>
          <button className="btn-ghost w-full" onClick={() => navigate('/customer/orders')}>View order details</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Orders / Subscriptions / Wallet / Profile ---------------- */
export function CustomerOrders() {
  const navigate = useNavigate();
  const { customerOrders } = useApp();
  const [type, setType] = useState('Food Orders');
  const [status, setStatus] = useState('Ongoing');
  const rows = customerOrders.filter((o) => (type === 'Tiffin Plans' ? o.type === 'Tiffin' : o.type !== 'Tiffin') && (status === 'All' || o.status === status));
  return (
    <div className="fade-in">
      <h1 className="mb-5 text-2xl font-extrabold text-[#2b1d20]">My Orders</h1>
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-white p-1 shadow-card">{['Food Orders', 'Tiffin Plans'].map((t) => <button key={t} onClick={() => setType(t)} className={`rounded-lg py-2.5 text-xs font-extrabold ${type === t ? 'bg-chaskaa-600 text-white' : 'text-[#8a7477]'}`}>{t}</button>)}</div>
      <div className="mb-5 flex gap-2">{['Ongoing', 'Completed', 'Cancelled', 'All'].map((s) => <button key={s} onClick={() => setStatus(s)} className={`rounded-full px-3 py-1.5 text-[11px] font-bold ${status === s ? 'bg-chaskaa-50 text-chaskaa-700 ring-1 ring-chaskaa-200' : 'text-[#8a7477]'}`}>{s}</button>)}</div>
      <div className="space-y-3">{rows.length ? rows.map((o) => (
        <div key={o.id} className="card flex gap-4 p-4 sm:p-5">
          <img src={dishImage(o.items)} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-extrabold">{o.vendor}</p><p className="mt-0.5 text-[11px] text-[#8a7477]">Order #{o.id} • {o.placed}</p></div><Badge tone={o.status === 'Delivered' ? 'green' : o.status === 'Cancelled' ? 'red' : 'amber'} dot>{o.status}</Badge></div>
            <p className="mt-3 text-xs text-[#6d585b]">{o.items}</p>
            <div className="mt-4 flex items-center justify-between border-t border-[#f6eae7] pt-3"><p className="text-sm font-extrabold">{inr(o.total)}</p><button className="text-xs font-extrabold text-chaskaa-600" onClick={() => navigate(`/customer/track/${o.id}`)}>{o.status === 'Delivered' ? 'View Details →' : 'Track Order →'}</button></div>
          </div>
        </div>
      )) : <div className="card p-10 text-center text-sm text-[#8a7477]">No {status.toLowerCase()} orders here yet.</div>}</div>
    </div>
  );
}

export function CustomerSubscriptions() {
  const { mySubscriptions, toggleMySubscription } = useApp();
  const navigate = useNavigate();
  return (
    <div className="fade-in">
      <div className="mb-5 flex items-center justify-between"><h1 className="text-2xl font-extrabold text-[#2b1d20]">My Subscriptions</h1><button className="btn-primary !py-2 !text-xs" onClick={() => navigate('/customer/tiffin')}>Browse plans</button></div>
      <div className="space-y-4">{mySubscriptions.map((s) => (
        <div key={s.id} className="card flex gap-4 p-4 sm:p-5">
          <img src={s.plan.toLowerCase().includes('corporate') ? planImages.Corporate : planImages.Student} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-base font-extrabold">{s.plan}</p><p className="text-[11px] text-[#8a7477]">{s.vendor} • {s.id}</p></div><Badge tone={s.status === 'Active' ? 'green' : 'amber'} dot>{s.status}</Badge></div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">{[['Duration', s.duration], ['Meals', s.meals], ['Start', s.start], ['Valid till', s.end]].map(([k, v]) => <div key={k} className="rounded-xl bg-[#fdf2f4] p-3"><p className="text-[10px] font-semibold text-[#8a7477]">{k}</p><p className="mt-0.5 font-extrabold">{v}</p></div>)}</div>
            <div className="mt-4 flex flex-wrap items-center gap-2"><button className="btn-soft !py-2 !text-xs" onClick={() => toggleMySubscription(s.id)}>{s.status === 'Paused' ? 'Resume plan' : 'Pause plan'}</button><button className="btn-ghost !py-2 !text-xs" onClick={() => navigate('/customer/tiffin')}>Change plan</button><span className="ml-auto text-sm font-extrabold text-chaskaa-600">{inr(s.price)}</span></div>
          </div>
        </div>
      ))}</div>
      {!mySubscriptions.length && <div className="card p-10 text-center text-sm text-[#8a7477]">No subscriptions yet. <button className="font-bold text-chaskaa-600" onClick={() => navigate('/customer/tiffin')}>Explore tiffin plans</button></div>}
    </div>
  );
}

export function Wallet() {
  const { walletBalance, topUpWallet, walletTxns } = useApp();
  const [amount, setAmount] = useState('');
  const add = () => { const n = Number(amount); if (!n || n < 1) return; topUpWallet(n); setAmount(''); };
  return (
    <div className="fade-in">
      <h1 className="mb-5 text-2xl font-extrabold text-[#2b1d20]">Chaskaa Wallet</h1>
      <div className="rounded-2xl bg-gradient-to-br from-wine-800 to-chaskaa-700 p-6 text-white shadow-float">
        <p className="text-xs text-white/70">Available balance</p>
        <p className="mt-1 text-4xl font-extrabold">{inr(walletBalance)}</p>
        <p className="mt-2 text-[11px] text-white/70">Use your wallet balance on food orders and tiffin plans.</p>
      </div>
      <div className="mt-5 card p-4">
        <p className="mb-3 text-xs font-extrabold text-[#2b1d20]">Add money</p>
        <div className="flex flex-wrap gap-2">{[100, 200, 500, 1000].map((a) => <button key={a} className="btn-soft !py-2 !text-xs" onClick={() => topUpWallet(a)}>+ ₹{a}</button>)}</div>
        <div className="mt-3 flex gap-2"><input className="input" placeholder="Enter custom amount" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ''))} /><button className="btn-primary shrink-0" onClick={add}>Add</button></div>
      </div>
      <Section title="Recent transactions"><div className="card divide-y divide-[#f6eae7]">{walletTxns.map((t) => <div key={t.id} className="flex items-center justify-between gap-3 p-4"><div className="flex items-center gap-3"><span className={`grid h-9 w-9 place-items-center rounded-lg ${t.credit ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}><Icon name={t.credit ? 'ArrowDownRight' : 'ArrowUpRight'} size={16} /></span><div><p className="text-xs font-bold">{t.label}</p><p className="text-[10px] text-[#8a7477]">{t.at}</p></div></div><b className={t.credit ? 'text-emerald-600' : 'text-rose-600'}>{t.credit ? '+ ' : '- '}{inr(t.amount)}</b></div>)}{!walletTxns.length && <p className="p-6 text-center text-xs text-[#8a7477]">No transactions yet.</p>}</div></Section>
    </div>
  );
}

export function CustomerAddresses() {
  const navigate = useNavigate();
  const { addresses, saveAddress, deleteAddress, setDefaultAddress } = useApp();
  const empty = { label: 'Home', line: '', city: 'Lucknow', pincode: '', phone: '' };
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const save = () => {
    if (!form.line.trim() || !form.pincode.trim()) return;
    saveAddress({ ...(editing || {}), ...form });
    setForm(empty); setEditing(null);
  };
  return (
    <div className="fade-in">
      <div className="mb-5 flex items-center gap-2 text-xs font-bold text-chaskaa-600"><button onClick={() => navigate('/customer/profile')}><Icon name="ArrowLeft" size={14} /></button> Profile</div>
      <h1 className="mb-5 text-2xl font-extrabold text-[#2b1d20]">Saved Addresses</h1>
      <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-3">
          {addresses.map((a) => (
            <div key={a.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2"><p className="text-sm font-extrabold">{a.label}</p>{a.isDefault && <Badge tone="green">Default</Badge>}</div>
                  <p className="mt-1 text-xs text-[#6d585b]">{a.line}</p>
                  <p className="text-[11px] text-[#8a7477]">{a.city} – {a.pincode} • {a.phone}</p>
                </div>
                <div className="flex gap-1">
                  <button className="rounded-lg p-2 text-[#8a7477] hover:bg-chaskaa-50 hover:text-chaskaa-700" onClick={() => { setEditing(a); setForm({ label: a.label, line: a.line, city: a.city, pincode: a.pincode, phone: a.phone || '' }); }} aria-label="Edit"><Icon name="Pencil" size={14} /></button>
                  {!a.isDefault && <button className="rounded-lg p-2 text-[#8a7477] hover:bg-rose-50 hover:text-rose-600" onClick={() => deleteAddress(a.id)} aria-label="Delete"><Icon name="Trash2" size={14} /></button>}
                </div>
              </div>
              {!a.isDefault && <button className="mt-3 text-[11px] font-bold text-chaskaa-600" onClick={() => setDefaultAddress(a.id)}>Set as default</button>}
            </div>
          ))}
          {!addresses.length && <div className="card p-8 text-center text-sm text-[#8a7477]">No saved addresses yet.</div>}
        </div>
        <div className="card h-fit p-5">
          <p className="mb-4 text-sm font-extrabold">{editing ? 'Edit address' : 'Add new address'}</p>
          <div className="space-y-3">
            <label className="block"><span className="label">Label</span><select className="input" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })}><option>Home</option><option>Work</option><option>Hostel</option><option>Other</option></select></label>
            <label className="block"><span className="label">Address line</span><textarea className="input min-h-[88px]" value={form.line} onChange={(e) => setForm({ ...form, line: e.target.value })} placeholder="Flat / street / landmark" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block"><span className="label">City</span><input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} /></label>
              <label className="block"><span className="label">Pincode</span><input className="input" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/[^0-9]/g, '').slice(0, 6) })} placeholder="226030" /></label>
            </div>
            <label className="block"><span className="label">Phone</span><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98xxxxxxx" /></label>
            <div className="flex gap-2"><button className="btn-primary flex-1" onClick={save}>{editing ? 'Update address' : 'Save address'}</button>{editing && <button className="btn-ghost" onClick={() => { setEditing(null); setForm(empty); }}>Cancel</button>}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CustomerHelp() {
  const { placeSupportTicket, tickets, session } = useApp();
  const [form, setForm] = useState({ subject: '', category: 'Order issue', detail: '' });
  const myTickets = tickets.filter((t) => (t.user || '').toLowerCase().includes('akash') || (t.email || '') === (session?.email || ''));
  const submit = (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.detail.trim()) return;
    placeSupportTicket({ id: 'TKT-' + Math.floor(1000 + Math.random() * 9000), subject: form.subject, category: form.category, detail: form.detail, user: 'Akash Rai', email: session?.email || 'akash.rai@example.com', status: 'Open', priority: 'Medium', created: 'Just now' });
    setForm({ subject: '', category: 'Order issue', detail: '' });
  };
  const faqs = [
    ['Where is my order?', 'Open My Orders, pick the order and tap Track Order to see live status.'],
    ['How do I pause my tiffin plan?', 'Go to My Subscriptions and use Pause plan. You can resume anytime before cutoff.'],
    ['How do refunds work?', 'Refunds for cancelled/failed orders are credited to your Chaskaa Wallet within 24-48 hours.'],
    ['How do I change my address?', 'Go to Profile → Saved Addresses to add, edit, or set a default address.'],
  ];
  return (
    <div className="fade-in">
      <h1 className="mb-5 text-2xl font-extrabold text-[#2b1d20]">Help & Support</h1>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="space-y-5">
          <div className="card p-5">
            <p className="mb-4 text-sm font-extrabold">Frequently asked questions</p>
            <div className="space-y-3">{faqs.map(([q, a]) => <details key={q} className="rounded-xl border border-[#f2eaea] bg-[#fffaf9] p-3"><summary className="cursor-pointer text-xs font-extrabold text-[#2b1d20]">{q}</summary><p className="mt-2 text-[11px] leading-relaxed text-[#6d585b]">{a}</p></details>)}</div>
          </div>
          <div className="card p-5">
            <p className="mb-3 text-sm font-extrabold">Contact us</p>
            <div className="space-y-2 text-xs text-[#6d585b]">
              <p className="flex items-center gap-2"><Icon name="Phone" size={14} className="text-chaskaa-600" /> +91 80000 12345 (8 AM – 10 PM)</p>
              <p className="flex items-center gap-2"><Icon name="Mail" size={14} className="text-chaskaa-600" /> support@chaskaa.in</p>
              <p className="flex items-center gap-2"><Icon name="MapPin" size={14} className="text-chaskaa-600" /> Gomti Nagar, Lucknow, Uttar Pradesh</p>
            </div>
          </div>
        </div>
        <div className="card p-5">
          <p className="mb-4 text-sm font-extrabold">Raise a support ticket</p>
          <form onSubmit={submit} className="space-y-3">
            <label className="block"><span className="label">Category</span><select className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Order issue</option><option>Payment / refund</option><option>Tiffin subscription</option><option>Delivery issue</option><option>Other</option></select></label>
            <label className="block"><span className="label">Subject</span><input className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Briefly describe the issue" /></label>
            <label className="block"><span className="label">Details</span><textarea className="input min-h-[110px]" value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} placeholder="Order ID, what happened, what you expected..." /></label>
            <button type="submit" className="btn-primary w-full">Submit ticket</button>
          </form>
          {myTickets.length > 0 && <div className="mt-5 border-t border-[#f2eaea] pt-4"><p className="mb-2 text-xs font-extrabold">Your recent tickets</p><div className="space-y-2">{myTickets.slice(0,4).map((t) => <div key={t.id} className="flex items-center justify-between rounded-lg bg-[#fdf8f8] px-3 py-2 text-[11px]"><span className="font-semibold text-[#4a3438]">{t.id} • {t.subject}</span><Badge tone={t.status === 'Resolved' ? 'green' : t.status === 'In progress' ? 'blue' : 'amber'}>{t.status}</Badge></div>)}</div></div>}
        </div>
      </div>
    </div>
  );
}

export function CustomerNotifications() {
  const { alerts, dismissAlert } = useApp();
  const [read, setRead] = useState([]);
  const items = [
    { id: 'n1', title: 'Order delivered', detail: 'Your order CHS42871 was delivered. Enjoy your meal!', time: '2 hours ago', icon: 'CheckCircle2' },
    { id: 'n2', title: 'Tiffin reminder', detail: 'Your lunch tiffin will arrive between 12:30 – 1:00 PM today.', time: 'Today, 10:00 AM', icon: 'Soup' },
    { id: 'n3', title: 'Offer unlocked', detail: 'Use CHASKAA30 for 30% off on your next food order.', time: 'Yesterday', icon: 'Gift' },
    ...alerts.map((a) => ({ id: a.id, title: a.title, detail: a.detail, time: a.time, icon: a.type === 'payment' ? 'Wallet' : 'Bell', live: true })),
  ];
  const markAll = () => setRead(items.map((i) => i.id));
  return (
    <div className="fade-in">
      <div className="mb-5 flex items-center justify-between gap-3"><h1 className="text-2xl font-extrabold text-[#2b1d20]">Notifications</h1><button className="text-xs font-bold text-chaskaa-600" onClick={markAll}>Mark all read</button></div>
      <div className="space-y-2">{items.map((n) => (
        <div key={n.id} className={`card flex gap-3 p-4 ${read.includes(n.id) ? 'opacity-70' : ''}`}>
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-chaskaa-50 text-chaskaa-600"><Icon name={n.icon} size={16} /></span>
          <div className="min-w-0 flex-1"><p className="text-sm font-bold text-[#2b1d20]">{n.title}</p><p className="mt-0.5 text-[11px] text-[#6d585b]">{n.detail}</p><p className="mt-1 text-[10px] text-[#a89598]">{n.time}</p></div>
          <div className="flex shrink-0 items-start gap-2">
            {!read.includes(n.id) && <button className="text-[10px] font-bold text-chaskaa-600" onClick={() => setRead((r) => [...r, n.id])}>Read</button>}
            {n.live && <button className="text-[#b09b9d] hover:text-rose-600" onClick={() => dismissAlert(n.id)} aria-label="Dismiss"><Icon name="X" size={14} /></button>}
          </div>
        </div>
      ))}</div>
    </div>
  );
}

export function CustomerProfile() {
  const navigate = useNavigate();
  const { address, profile, updateProfile, signOut } = useApp();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const save = () => { updateProfile(form); setEditing(false); };
  const links = [
    ['Saved Addresses', 'MapPin', '/customer/addresses', 'Manage delivery locations'],
    ['My Wallet', 'Wallet', '/customer/wallet', `Balance & transactions`],
    ['My Subscriptions', 'CalendarCheck', '/customer/subscriptions', 'Active tiffin plans'],
    ['Notifications', 'Bell', '/customer/notifications', 'Offers & order updates'],
    ['Help & Support', 'HelpCircle', '/customer/help', 'FAQs & raise a ticket'],
  ];
  return (
    <div className="fade-in">
      <div className="flex items-center gap-4 rounded-2xl border border-[#f6e4ea] bg-white p-5 shadow-card">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-chaskaa-100 text-xl font-extrabold text-chaskaa-700">{(profile.name || 'U').split(' ').map((p) => p[0]).slice(0,2).join('')}</span>
        <div className="min-w-0 flex-1">
          <p className="text-lg font-extrabold text-[#2b1d20]">{profile.name}</p>
          <p className="text-xs text-[#8a7477]">{profile.phone} • {profile.email}</p>
          <Badge tone="green" className="mt-2">{profile.type} account</Badge>
        </div>
        <button className="ml-auto rounded-lg p-2 text-chaskaa-600 hover:bg-chaskaa-50" onClick={() => { setForm(profile); setEditing(true); }} aria-label="Edit profile"><Icon name="Pencil" size={16} /></button>
      </div>

      {editing && (
        <div className="card mt-5 p-5">
          <p className="mb-4 text-sm font-extrabold">Edit profile</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block"><span className="label">Full name</span><input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
            <label className="block"><span className="label">Phone</span><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
            <label className="block"><span className="label">Email</span><input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
            <label className="block"><span className="label">Account type</span><select className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Student</option><option>Professional</option><option>Family</option></select></label>
          </div>
          <div className="mt-4 flex gap-2"><button className="btn-primary" onClick={save}>Save changes</button><button className="btn-ghost" onClick={() => setEditing(false)}>Cancel</button></div>
        </div>
      )}

      <div className="mt-5 card p-5">
        <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-bold text-[#8a7477]">Default delivery address</p><p className="mt-1 text-sm font-bold">{address.line}</p><p className="text-xs text-[#8a7477]">{address.city} – {address.pincode}</p></div><button className="btn-soft !py-2 !text-xs" onClick={() => navigate('/customer/addresses')}>Manage</button></div>
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">{links.map(([label, icon, path, sub]) => <button key={label} onClick={() => navigate(path)} className="flex items-center gap-3 rounded-xl border border-[#f6e4ea] bg-white p-4 text-left transition hover:border-chaskaa-200 hover:shadow-card"><span className="grid h-9 w-9 place-items-center rounded-lg bg-chaskaa-50 text-chaskaa-600"><Icon name={icon} size={17} /></span><span className="min-w-0 flex-1"><span className="block text-xs font-extrabold text-[#4a3438]">{label}</span><span className="block text-[10px] text-[#8a7477]">{sub}</span></span><Icon name="ChevronRight" size={15} className="text-[#b09b9d]" /></button>)}</div>

      <div className="mt-6 flex flex-col gap-2">
        <button onClick={() => { signOut(); navigate('/login', { replace: true }); }} className="w-full rounded-xl border border-rose-200 bg-white py-3 text-xs font-extrabold text-rose-600 hover:bg-rose-50">Sign out</button>
        <p className="text-center text-[10px] text-[#a89598]">Chaskaa Customer App • v1.0</p>
      </div>
    </div>
  );
}
