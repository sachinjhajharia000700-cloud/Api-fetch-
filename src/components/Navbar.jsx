import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Search, ShoppingBag, Sun, Moon, Sparkles, Heart, User, LogOut, Shield, X, Menu } from 'lucide-react';
import { setSearchQuery } from '../redux/productsSlice';
import { toggleTheme } from '../redux/themeSlice';
import { toggleCart, toggleWishlistOpen, setAuthOpen, toggleMobileMenu } from '../redux/uiSlice';
import { logout } from '../redux/authSlice';

function Navbar() {
  const dispatch = useDispatch();
  const dropdownRef = useRef(null);
  
  const searchQuery = useSelector((state) => state.products.searchQuery);
  const theme = useSelector((state) => state.theme.value);
  const cartItems = useSelector((state) => state.cart.items);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const currentUser = useSelector((state) => state.auth.currentUser);
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSearchMobileOpen, setIsSearchMobileOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="navbar fixed top-0 left-0 right-0 h-[70px] flex justify-between items-center px-4 sm:px-8 z-[100] shadow-sm glass">
      {/* Mobile-only Left Hamburger Menu Button */}
      <button 
        onClick={() => dispatch(toggleMobileMenu())} 
        className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150 sm:hidden nav-btn" 
        aria-label="Open menu"
        title="Open menu"
      >
        <Menu size={22} />
      </button>

      {/* Brand Logo - Centered absolutely on mobile, static on desktop */}
      <a 
        href="/" 
        className="flex items-center gap-2.5 no-underline flex-shrink-0 absolute left-1/2 -translate-x-1/2 sm:static sm:left-auto sm:translate-x-0" 
        onClick={(e) => { e.preventDefault(); dispatch(setSearchQuery('')); }}
      >
        <Sparkles className="text-accent animate-sparkle-pulse" size={20} />
        <span className="flex items-baseline gap-1">
          <span className="font-sans font-light text-[1.25rem] sm:text-[1.45rem] tracking-[0.1em] sm:tracking-[0.18em] text-text-primary uppercase">
            Sachika
          </span>
          <span className="font-serif italic font-bold text-[1.35rem] sm:text-[1.55rem] tracking-[0.05em] uppercase bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent logo-luxe">
            Luxe
          </span>
        </span>
      </a>

      {/* Desktop Search - Hidden on mobile view */}
      <div className="relative flex items-center w-[300px] search-container hidden sm:flex">
        <Search className="absolute left-3.5 text-text-muted search-icon pointer-events-none" size={18} />
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          className="w-full pl-10 pr-4 py-2 rounded-full border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150 search-input"
        />
      </div>

      {/* Right Controls Area (Wishlist, Cart, Profile) - Hidden on mobile view */}
      <div className="flex items-center gap-1.5 sm:gap-5 z-10 flex-shrink-0 hidden sm:flex">
        {/* Desktop Theme Switcher Button */}
        <button 
          onClick={() => dispatch(toggleTheme())} 
          className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center relative hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150 nav-btn" 
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <Sun size={20} />
          ) : (
            <Moon size={20} />
          )}
        </button>

        {/* Wishlist Button */}
        <button 
          onClick={() => dispatch(toggleWishlistOpen())} 
          className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center relative hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150 nav-btn" 
          aria-label="View wishlist"
          title="Open wishlist"
        >
          <Heart size={20} className={wishlistCount > 0 ? "text-accent fill-accent" : ""} />
          {wishlistCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-white text-[0.75rem] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center animate-[bounce_0.3s_ease-out]">
              {wishlistCount}
            </span>
          )}
        </button>

        {/* Cart Button */}
        <button 
          onClick={() => dispatch(toggleCart())} 
          className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center relative hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150 nav-btn" 
          aria-label="View shopping bag"
          title="Open shopping cart"
        >
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-accent text-white text-[0.75rem] font-bold w-[18px] h-[18px] rounded-full flex items-center justify-center animate-[bounce_0.3s_ease-out]">
              {cartCount}
            </span>
          )}
        </button>

        {/* Vertical Divider */}
        <div className="h-5 w-[1px] bg-border-custom self-center mx-0.5 sm:mx-1" />

        {currentUser ? (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-accent text-white font-bold text-xs flex items-center justify-center cursor-pointer border border-white/20 hover:scale-105 active:scale-95 transition-all duration-200"
              title={currentUser.name}
            >
              {getInitials(currentUser.name)}
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-[240px] bg-bg-surface border border-border-custom rounded-xl shadow-xl p-4 flex flex-col gap-3 glass animate-[scaleIn_0.2s_ease-out] z-[150]">
                <div className="flex flex-col gap-1 border-b border-border-custom pb-3">
                  <span className="font-semibold text-sm text-text-primary line-clamp-1">{currentUser.name}</span>
                  <span className="text-[11px] text-text-muted line-clamp-1">{currentUser.email}</span>
                  <div className="flex items-center gap-1 mt-1.5 self-start px-2 py-0.5 rounded bg-accent/15 text-accent text-[9px] font-bold uppercase tracking-wider">
                    <Shield size={10} />
                    <span>{currentUser.tier || 'Luxe Member'}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => {
                      alert(`Account details for ${currentUser.name}: \n• Role: ${currentUser.role || 'VIP customer'} \n• Status: Active Luxe Club Member`);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left bg-none border-0 px-2 py-1.5 rounded-md text-xs font-medium text-text-secondary cursor-pointer hover:bg-bg-surface-hover hover:text-text-primary transition-colors duration-150 flex items-center gap-2"
                  >
                    <User size={13} />
                    <span>View Profile</span>
                  </button>

                  <button
                    onClick={() => {
                      dispatch(logout());
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left bg-none border-0 px-2 py-1.5 rounded-md text-xs font-semibold text-danger cursor-pointer hover:bg-danger/10 hover:text-danger transition-colors duration-150 flex items-center gap-2"
                  >
                    <LogOut size={13} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => dispatch(setAuthOpen(true))}
            className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150 sm:border sm:border-primary sm:text-primary sm:px-4.5 sm:py-2 sm:rounded-full sm:text-xs sm:font-bold nav-btn"
            aria-label="Sign In"
            title="Sign In"
          >
            <User size={20} />
            <span className="hidden sm:inline ml-1.5">Sign In</span>
          </button>
        )}
      </div>

      {/* Mobile-only Search Button - Positioned in the right top corner */}
      <button 
        onClick={() => setIsSearchMobileOpen(!isSearchMobileOpen)} 
        className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150 sm:hidden nav-btn z-10" 
        aria-label="Search products"
        title="Search products"
      >
        {isSearchMobileOpen ? <X size={20} /> : <Search size={22} />}
      </button>

      {/* Mobile Collapsible Search Drawer Overlay */}
      {isSearchMobileOpen && (
        <div className="absolute top-[70px] left-0 right-0 h-[60px] bg-bg-surface border-b border-border-custom px-4 flex items-center z-[90] glass animate-slide-down sm:hidden">
          <div className="relative flex items-center w-full">
            <Search className="absolute left-3.5 text-text-muted pointer-events-none" size={16} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              autoFocus
              className="w-full pl-10 pr-10 py-2 rounded-full border border-border-custom bg-bg-app text-text-primary font-sans text-sm focus:outline-none focus:border-primary focus:ring-3 focus:ring-primary/20 focus:bg-bg-surface transition-all duration-150"
            />
            {searchQuery && (
              <button 
                onClick={() => dispatch(setSearchQuery(''))}
                className="absolute right-3.5 bg-none border-0 text-text-muted hover:text-text-primary cursor-pointer p-0.5"
                title="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
