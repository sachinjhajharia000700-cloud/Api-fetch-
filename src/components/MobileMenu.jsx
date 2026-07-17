import { useSelector, useDispatch } from 'react-redux';
import { ShoppingBag, Sun, Moon, Sparkles, Heart, User, LogOut, X } from 'lucide-react';
import { toggleTheme } from '../redux/themeSlice';
import { toggleCart, toggleWishlistOpen, setAuthOpen, setMobileMenuOpen } from '../redux/uiSlice';
import { logout } from '../redux/authSlice';

function MobileMenu() {
  const dispatch = useDispatch();
  
  const isMobileMenuOpen = useSelector((state) => state.ui.isMobileMenuOpen);
  const theme = useSelector((state) => state.theme.value);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const currentUser = useSelector((state) => state.auth.currentUser);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  if (!isMobileMenuOpen) return null;

  return (
    <div className="fixed inset-0 bg-bg-surface z-[250] flex flex-col sm:hidden animate-[fadeIn_0.15s_ease-out] overflow-hidden">
      {/* Drawer Header */}
      <div className="p-5 border-b border-border-custom flex justify-between items-center bg-bg-app/20 h-[70px]">
        <a 
          href="/" 
          className="flex items-center gap-2 no-underline"
          onClick={(e) => { 
            e.preventDefault(); 
            dispatch(setMobileMenuOpen(false)); 
          }}
        >
          <Sparkles className="text-accent animate-sparkle-pulse" size={16} />
          <span className="font-sans font-light text-base tracking-[0.1em] text-text-primary uppercase">
            Sachika <span className="font-serif italic font-bold text-accent">Luxe</span>
          </span>
        </a>
        <button 
          onClick={() => dispatch(setMobileMenuOpen(false))}
          className="bg-none border-0 text-text-secondary cursor-pointer p-1.5 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150"
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
      </div>

      {/* Drawer Body */}
      <div className="flex-grow overflow-y-auto p-5 flex flex-col gap-6">
        {/* Shopping Links Section */}
        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">Shopping Bag & Wishlist</label>
          <div className="flex flex-col gap-1.5">
            {/* Wishlist Link */}
            <button
              onClick={() => {
                dispatch(toggleWishlistOpen());
                dispatch(setMobileMenuOpen(false));
              }}
              className="w-full border-0 bg-bg-surface hover:bg-bg-surface-hover rounded-lg px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-text-secondary hover:text-text-primary transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Heart size={16} className={wishlistCount > 0 ? "text-accent fill-accent" : ""} />
                <span>My Wishlist</span>
              </div>
              {wishlistCount > 0 ? (
                <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {wishlistCount}
                </span>
              ) : (
                <span className="text-[10px] text-text-muted">Empty</span>
              )}
            </button>

            {/* Cart Link */}
            <button
              onClick={() => {
                dispatch(toggleCart());
                dispatch(setMobileMenuOpen(false));
              }}
              className="w-full border-0 bg-bg-surface hover:bg-bg-surface-hover rounded-lg px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-text-secondary hover:text-text-primary transition-all cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag size={16} />
                <span>Shopping Cart</span>
              </div>
              {cartCount > 0 ? (
                <span className="bg-accent text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              ) : (
                <span className="text-[10px] text-text-muted">Empty</span>
              )}
            </button>
          </div>
        </div>

        {/* Settings & Theme Section */}
        <div className="flex flex-col gap-2">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">Settings</label>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="w-full border-0 bg-bg-surface hover:bg-bg-surface-hover rounded-lg px-3 py-2.5 flex items-center justify-between text-xs font-semibold text-text-secondary hover:text-text-primary transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === 'dark' ? 'Light Theme' : 'Dark Theme'}</span>
            </div>
            <span className="text-[10px] text-text-muted capitalize">{theme} Mode</span>
          </button>
        </div>
      </div>

      {/* Drawer Footer / Account section */}
      <div className="p-5 border-t border-border-custom bg-bg-app/40 pb-8">
        {currentUser ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-semibold text-xs text-text-primary">{currentUser.name}</span>
              <span className="text-[10px] text-text-muted">{currentUser.email}</span>
              <span className="text-[9px] font-bold text-accent uppercase tracking-wider mt-1">{currentUser.tier || 'Luxe Member'}</span>
            </div>
            <button
              onClick={() => {
                dispatch(logout());
                dispatch(setMobileMenuOpen(false));
              }}
              className="w-full text-center bg-danger/10 border-0 p-2 rounded-lg text-xs font-bold text-danger cursor-pointer hover:bg-danger/15 transition-all flex items-center justify-center gap-2"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <button
            onClick={() => {
              dispatch(setAuthOpen(true));
              dispatch(setMobileMenuOpen(false));
            }}
            className="w-full text-center bg-gradient-to-tr from-primary to-accent text-white border-0 p-2.5 rounded-lg text-xs font-bold cursor-pointer shadow-[0_2px_8px_rgba(99,102,241,0.15)] flex items-center justify-center gap-2"
          >
            <User size={14} />
            <span>Sign In / Register</span>
          </button>
        )}
      </div>
    </div>
  );
}

export default MobileMenu;
