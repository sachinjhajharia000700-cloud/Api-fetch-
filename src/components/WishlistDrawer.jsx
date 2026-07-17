import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Trash2, Heart, ShoppingCart } from 'lucide-react';
import { removeFromWishlist } from '../redux/wishlistSlice';
import { addItem } from '../redux/cartSlice';
import { setWishlistOpen } from '../redux/uiSlice';

function WishlistDrawer() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.isWishlistOpen);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  // Handle overlay click to close drawer
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      dispatch(setWishlistOpen(false));
    }
  };

  // Close drawer on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') dispatch(setWishlistOpen(false));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-[4px] z-[250] flex justify-end animate-[fadeIn_0.2s_ease-out]"
      onClick={handleOverlayClick}
    >
      <div className="bg-bg-surface border-l border-border-custom w-full max-w-[420px] h-full flex flex-col shadow-xl animate-[slideInRight_0.3s_cubic-bezier(0.16,1,0.3,1)]">
        <div className="p-6 border-b border-border-custom flex justify-between items-center">
          <h2 className="text-[1.25rem] font-bold m-0 flex items-center gap-2">
            <Heart size={20} className="text-accent" fill="currentColor" />
            <span>Your Wishlist</span>
          </h2>
          <button 
            className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150" 
            onClick={() => dispatch(setWishlistOpen(false))} 
            aria-label="Close wishlist"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-5">
          {wishlistItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-text-muted gap-4">
              <Heart size={48} strokeWidth={1.5} className="text-text-muted" />
              <p className="text-base m-0">Your wishlist is empty.</p>
              <button 
                onClick={() => dispatch(setWishlistOpen(false))} 
                className="whitespace-nowrap px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer transition-all duration-150 hover:bg-primary-hover shadow-[0_4px_10px_rgba(99,102,241,0.3)] mt-2" 
              >
                Explore Products
              </button>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div key={item.id} className="flex gap-4 items-center pb-5 border-b border-border-custom">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  className="w-[70px] h-[70px] bg-slate-100 rounded-sm object-cover flex-shrink-0" 
                />
                
                <div className="flex flex-col flex-grow gap-1">
                  <div className="text-[0.95rem] font-semibold text-text-primary line-clamp-1" title={item.title}>
                    {item.title}
                  </div>
                  <div className="text-[0.9rem] text-text-secondary font-bold">
                    ${item.price}
                  </div>
                  
                  <div className="flex items-center justify-between mt-1">
                    <button
                      onClick={() => {
                        dispatch(addItem(item));
                        dispatch(removeFromWishlist(item.id));
                      }}
                      className="bg-primary hover:bg-primary-hover text-white text-xs font-semibold px-3 py-1.5 rounded flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
                    >
                      <ShoppingCart size={12} />
                      <span>Move to Cart</span>
                    </button>

                    <button 
                      className="bg-none border-0 text-text-muted cursor-pointer p-1 rounded flex items-center justify-center transition-all duration-150 hover:text-danger hover:bg-danger/10"
                      onClick={() => dispatch(removeFromWishlist(item.id))}
                      aria-label="Remove item"
                      title="Remove from wishlist"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default WishlistDrawer;
