import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Compass,
  ShoppingBag,
  Shield,
  LogOut,
  User,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStore } from '../context/StoreContext';
import { isSupabaseConfigured } from '../lib/supabase';
import { isFlutterwaveConfigured } from '../lib/flutterwave';

export default function Navbar() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const { cartCount, setIsCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `relative py-1 font-semibold tracking-wide transition-colors ${
      isActive ? 'text-gold-400' : 'text-slate-200 hover:text-gold-400'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gold-500/30 bg-navy-900/95 text-white backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-5 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3.5">
            <div className="grid h-11 w-11 place-items-center rounded-xl border border-gold-400/50 bg-gradient-to-br from-gold-400/20 to-gold-500/5 text-gold-400 shadow-md">
              <Compass size={22} />
            </div>
            <div>
              <div className="font-crest text-lg font-bold tracking-wider text-white">
                Hiram&apos;s Craft
              </div>
              <div className="text-xs uppercase tracking-[0.16em] text-gold-400">
                Masonic Regalia &amp; Supplies
              </div>
            </div>
          </Link>

          <nav
            className={`${
              mobileOpen
                ? 'absolute inset-x-0 top-full flex flex-col items-start gap-4 border-b border-gold-500/30 bg-navy-900 px-6 py-5'
                : 'hidden'
            } lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
          >
            <NavLink
              to="/"
              end
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/shop"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Shop
            </NavLink>
            <NavLink
              to="/about"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Contact
            </NavLink>
            {isAdmin && (
              <NavLink
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 rounded-full border border-gold-500/45 bg-gold-500/15 px-3 py-0.5 text-sm font-semibold transition ${
                    isActive
                      ? 'text-gold-400'
                      : 'text-gold-400/90 hover:text-gold-400'
                  }`
                }
              >
                <Shield size={14} /> Admin
              </NavLink>
            )}

            <div className="flex w-full flex-col gap-2.5 border-t border-white/10 pt-3 lg:hidden">
              {user ? (
                <button
                  className="text-left font-semibold text-slate-200 hover:text-gold-400"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                >
                  Sign Out ({profile?.full_name || user.email})
                </button>
              ) : (
                <>
                  <NavLink
                    to="/signin"
                    className={navLinkClass}
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign In
                  </NavLink>
                  <NavLink
                    to="/signup"
                    className={navLinkClass}
                    onClick={() => setMobileOpen(false)}
                  >
                    Sign Up
                  </NavLink>
                </>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-sm lg:inline-flex">
                <User size={15} className="text-gold-400" />
                <span className="max-w-36 truncate font-medium">
                  {profile?.full_name || user.email?.split('@')[0]}
                </span>
                <button
                  className="grid place-items-center text-slate-300 transition hover:text-white"
                  onClick={signOut}
                  title="Sign Out"
                  aria-label="Sign Out"
                >
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <div className="hidden items-center gap-2 lg:flex">
                <Link
                  to="/signin"
                  className="rounded-lg px-3 py-1.5 font-semibold text-slate-200 transition hover:text-gold-400"
                >
                  Sign In
                </Link>
                <Link
                  to="/signup"
                  className="rounded-lg border border-gold-400/55 px-3.5 py-1.5 font-semibold text-gold-400 transition hover:bg-gold-400/10"
                >
                  Sign Up
                </Link>
              </div>
            )}

            <button
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-gold-400 to-gold-500 px-4 py-1.5 font-bold text-navy-950 shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag size={17} />
              <span>Cart</span>
              {cartCount > 0 && (
                <span className="rounded-full bg-navy-950 px-2 py-0.5 text-xs text-gold-400">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              className="grid place-items-center rounded-lg border border-white/20 p-2 text-white lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
