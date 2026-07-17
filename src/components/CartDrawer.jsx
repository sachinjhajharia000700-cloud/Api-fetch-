import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck } from 'lucide-react';
import { updateQuantity, removeItem, clearCart } from '../redux/cartSlice';
import { setCartOpen, setAuthOpen } from '../redux/uiSlice';

function CartDrawer() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.isCartOpen);
  const cartItems = useSelector((state) => state.cart.items);
  const currentUser = useSelector((state) => state.auth.currentUser);

  // Handle overlay click to close drawer
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      dispatch(setCartOpen(false));
    }
  };

  // Close drawer on Escape key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') dispatch(setCartOpen(false));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dispatch]);

  if (!isOpen) return null;

  // Calculate total price
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (!currentUser) {
      // Close cart and open auth modal
      dispatch(setCartOpen(false));
      dispatch(setAuthOpen(true));
      return;
    }
    
    alert(`🎉 Purchase simulated successfully! \n\nTotal value: $${subtotal.toFixed(2)} \nCustomer: ${currentUser.name} \nTier: ${currentUser.tier || 'Luxe Member'} \n\nThank you for shopping with Sachika Luxe!`);
    dispatch(clearCart());
    dispatch(setCartOpen(false));
  };

  return (
    <div 
      className="fixed inset-0 bg-slate-900/40 backdrop-blur-[4px] z-[250] flex justify-end animate-[fadeIn_0.2s_ease-out]"
      onClick={handleOverlayClick}
    >
      <div className="bg-bg-surface border-l border-border-custom w-full max-w-[420px] h-full flex flex-col shadow-xl animate-[slideInRight_0.3s_cubic-bezier(0.16,1,0.3,1)]">
        <div className="p-6 border-b border-border-custom flex justify-between items-center">
          <h2 className="text-[1.25rem] font-bold m-0 flex items-center gap-2">
            <ShoppingBag size={20} />
            <span>Your Cart</span>
          </h2>
          <button 
            className="bg-none border-0 text-text-secondary cursor-pointer p-2 rounded-full flex items-center justify-center hover:bg-bg-surface-hover hover:text-text-primary transition-all duration-150" 
            onClick={() => dispatch(setCartOpen(false))} 
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-5">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-text-muted gap-4">
              <ShoppingBag size={48} strokeWidth={1.5} />
              <p className="text-base m-0">Your shopping cart is empty.</p>
              <button 
                onClick={() => dispatch(setCartOpen(false))} 
                className="whitespace-nowrap px-6 py-2.5 rounded-full bg-primary text-white text-xs font-semibold cursor-pointer transition-all duration-150 hover:bg-primary-hover shadow-[0_4px_10px_rgba(99,102,241,0.3)] mt-2" 
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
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
                    <div className="flex items-center border border-border-custom rounded bg-bg-app overflow-hidden">
                      <button 
                        className="bg-none border-0 text-text-secondary w-7 h-7 cursor-pointer flex items-center justify-center transition-colors duration-150 hover:bg-bg-surface-hover"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }))}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-xs font-semibold w-[30px] text-center">{item.quantity}</span>
                      <button 
                        className="bg-none border-0 text-text-secondary w-7 h-7 cursor-pointer flex items-center justify-center transition-colors duration-150 hover:bg-bg-surface-hover"
                        onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button 
                      className="bg-none border-0 text-text-muted cursor-pointer p-1 rounded flex items-center justify-center transition-all duration-150 hover:text-danger hover:bg-danger/10"
                      onClick={() => dispatch(removeItem(item.id))}
                      aria-label="Remove item"
                      title="Delete from cart"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-6 border-t border-border-custom bg-bg-app flex flex-col gap-4">
            <div className="flex justify-between text-[1.1rem] font-bold text-text-primary">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            
            {!currentUser && (
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-lg flex items-start gap-2 text-xs text-text-secondary animate-pulse">
                <ShieldCheck size={16} className="text-accent flex-shrink-0 mt-0.5" />
                <span>Sign in to unlock free luxury shipping & loyalty points on this order.</span>
              </div>
            )}

            <button 
              className="bg-gradient-to-r from-primary to-accent text-white font-semibold text-base p-[0.9rem] rounded-md cursor-pointer text-center shadow-[0_4px_10px_rgba(99,102,241,0.2)] transition-all duration-300 hover:translate-y-[-1px] hover:shadow-[0_6px_15px_rgba(99,102,241,0.3)]" 
              onClick={handleCheckout}
            >
              {currentUser ? 'Proceed to Simulated Checkout' : 'Sign In to Checkout'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartDrawer;
