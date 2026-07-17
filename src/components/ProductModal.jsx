import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Star, ShoppingCart, Shield, Truck, RotateCcw, Heart } from 'lucide-react';
import { addItem } from '../redux/cartSlice';
import { setSelectedProduct } from '../redux/uiSlice';
import { toggleWishlist } from '../redux/wishlistSlice';

function ProductModal() {
  const dispatch = useDispatch();
  const product = useSelector((state) => state.ui.selectedProduct);
  const wishlistItems = useSelector((state) => state.wishlist.items);

  const isWishlisted = wishlistItems.some((item) => item.id === product?.id);

  const [activeImage, setActiveImage] = useState(
    product?.images?.[0] || product?.thumbnail || ''
  );

  // Handle overlay click to close modal
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      dispatch(setSelectedProduct(null));
    }
  };

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') dispatch(setSelectedProduct(null));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch]);

  if (!product) return null;

  const discountAmount = product.discountPercentage || 0;
  const originalPrice = discountAmount > 0 
    ? Math.round(product.price / (1 - discountAmount / 100)) 
    : product.price;

  const dimensions = product.dimensions;
  const dimensionsStr = dimensions 
    ? `${dimensions.width || 0} x ${dimensions.height || 0} x ${dimensions.depth || 0} cm` 
    : null;

  return (
    <div 
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[200] p-4 md:p-8 animate-[fadeIn_0.3s_ease-out]"
      onClick={handleOverlayClick}
    >
      <div className="bg-bg-surface border-l border-border-custom rounded-lg max-w-[900px] w-full max-h-[90vh] overflow-y-auto relative shadow-xl flex flex-col animate-[slideUp_0.3s_cubic-bezier(0.34,1.56,0.64,1)]">
        <button 
          className="absolute top-4 right-4 bg-bg-surface border border-border-custom text-text-secondary rounded-full w-9 h-9 flex items-center justify-center cursor-pointer z-10 transition-all duration-150 hover:bg-bg-surface-hover hover:text-text-primary hover:rotate-90"
          onClick={() => dispatch(setSelectedProduct(null))} 
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-8 p-6 md:p-10 pt-14 md:pt-10">
          {/* Left Side: Images Gallery */}
          <div className="flex flex-col gap-4">
            <div className="bg-slate-100 rounded-md overflow-hidden w-full h-[300px] md:h-[350px] flex items-center justify-center">
              <img 
                src={activeImage} 
                alt={product.title} 
                className="w-full h-full object-contain" 
              />
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto py-1 scrollbar-thin">
                {product.images.map((imgUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`flex-shrink-0 w-[60px] h-[60px] rounded border-2 bg-slate-100 overflow-hidden cursor-pointer p-0 transition-all duration-150 ${
                      activeImage === imgUrl ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img src={imgUrl} alt={`${product.title} thumb ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Product Details */}
          <div className="flex flex-col gap-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-primary">{product.brand || 'Sachika Luxury'}</div>
            <h2 className="text-[1.75rem] font-bold text-text-primary leading-tight m-0">{product.title}</h2>
            
            <div className="flex items-center gap-2 text-warning font-semibold text-sm">
              <Star size={16} fill="currentColor" />
              <span>{product.rating?.toFixed(1) || '4.5'}</span>
              <span className="text-text-muted font-normal">•</span>
              <span className="text-text-secondary font-normal">{product.reviews?.length || 12} Customer Reviews</span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-[2rem] font-bold text-text-primary">${product.price}</span>
              {discountAmount > 0 && (
                <>
                  <span className="text-lg line-through text-text-muted">${originalPrice}</span>
                  <span className="bg-danger text-white px-2 py-1 rounded text-xs font-bold">SAVE {Math.round(discountAmount)}%</span>
                </>
              )}
            </div>

            <p className="text-sm leading-relaxed text-text-secondary m-0">{product.description}</p>

            {/* Additional specifications & meta details */}
            <div className="grid grid-cols-2 gap-3 border-y border-border-custom py-4 text-xs text-text-secondary">
              <div className="flex gap-2">
                <span className="font-semibold text-text-primary">Stock Status:</span>
                <span style={{ color: product.stock > 5 ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                  {product.availabilityStatus || (product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock')}
                </span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-text-primary">SKU:</span>
                <span>{product.sku || 'N/A'}</span>
              </div>
              {dimensionsStr && (
                <div className="flex gap-2">
                  <span className="font-semibold text-text-primary">Dimensions:</span>
                  <span>{dimensionsStr}</span>
                </div>
              )}
              {product.weight && (
                <div className="flex gap-2">
                  <span className="font-semibold text-text-primary">Weight:</span>
                  <span>{product.weight}g</span>
                </div>
              )}
            </div>

            {/* Extra assurance/trust factors */}
            <div className="flex flex-col gap-2 text-xs text-text-secondary">
              {product.warrantyInformation && (
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-primary" />
                  <span>{product.warrantyInformation}</span>
                </div>
              )}
              {product.shippingInformation && (
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-primary" />
                  <span>{product.shippingInformation}</span>
                </div>
              )}
              {product.returnPolicy && (
                <div className="flex items-center gap-2">
                  <RotateCcw size={16} className="text-primary" />
                  <span>{product.returnPolicy}</span>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                className="flex-grow bg-gradient-to-r from-primary to-accent text-white font-semibold text-base p-4 rounded-md cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(99,102,241,0.3)] transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_6px_20px_rgba(99,102,241,0.4)]"
                onClick={() => {
                  dispatch(addItem(product));
                  dispatch(setSelectedProduct(null));
                }}
              >
                <ShoppingCart size={18} />
                Add to Shopping Bag
              </button>
              
              <button
                onClick={() => dispatch(toggleWishlist(product))}
                className="p-4 rounded-md border border-border-custom bg-bg-surface hover:bg-bg-surface-hover text-text-secondary hover:text-accent cursor-pointer flex items-center justify-center transition-all duration-150"
                aria-label="Add to wishlist"
                title="Add to wishlist"
              >
                <Heart size={20} className={isWishlisted ? "text-accent fill-accent animate-[bounce_0.2s_ease-out]" : "text-text-secondary"} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
