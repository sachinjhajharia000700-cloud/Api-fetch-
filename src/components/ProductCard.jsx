import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Plus, Check, Heart } from 'lucide-react';
import { addItem } from '../redux/cartSlice';
import { setSelectedProduct } from '../redux/uiSlice';
import { toggleWishlist } from '../redux/wishlistSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent opening the detail modal
    dispatch(addItem(product));
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleToggleWishlist = (e) => {
    e.stopPropagation(); // Prevent opening the detail modal
    dispatch(toggleWishlist(product));
  };

  // Calculate original price before discount
  const discountAmount = product.discountPercentage || 0;
  const originalPrice = discountAmount > 0 
    ? Math.round(product.price / (1 - discountAmount / 100)) 
    : product.price;

  return (
    <div 
      className="flex flex-col relative bg-bg-surface border border-border-custom rounded-lg shadow-sm cursor-pointer overflow-hidden transform hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300"
      onClick={() => dispatch(setSelectedProduct(product))}
    >
      <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
        {/* Left Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          {discountAmount > 0 && (
            <span className="px-2.5 py-1 rounded-sm text-[0.75rem] font-bold uppercase bg-danger text-white">
              -{Math.round(discountAmount)}%
            </span>
          )}
          <span className="px-2.5 py-1 rounded-sm text-[0.75rem] font-bold uppercase bg-slate-900/70 text-white backdrop-blur-sm capitalize">
            {product.category}
          </span>
        </div>

        {/* Wishlist Heart Icon floating on top-right */}
        <button
          onClick={handleToggleWishlist}
          className="absolute top-3 right-3 p-2 rounded-full bg-bg-surface/80 hover:bg-bg-surface text-text-secondary hover:text-accent shadow-sm cursor-pointer z-10 transition-all duration-150"
          aria-label="Add to wishlist"
          title="Add to wishlist"
        >
          <Heart size={16} className={isWishlisted ? "text-accent fill-accent animate-[bounce_0.2s_ease-out]" : "text-text-secondary"} />
        </button>

        <img 
          src={product.thumbnail} 
          alt={product.title} 
          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500 hover:scale-108"
          loading="lazy" 
        />
      </div>

      <div className="p-5 flex flex-col flex-grow gap-2">
        <div className="flex items-center gap-1 text-[0.85rem] text-warning font-semibold">
          <Star size={14} fill="currentColor" />
          <span>{product.rating?.toFixed(1) || '4.5'}</span>
          <span className="text-text-muted font-normal text-[0.8rem]">({product.stock || 10} left)</span>
        </div>

        <h3 className="text-base font-semibold text-text-primary line-clamp-2 leading-snug h-[3.1rem] m-0">
          {product.title}
        </h3>
        <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed h-[2.5rem] m-0">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border-custom">
          <div className="flex flex-col">
            {discountAmount > 0 && (
              <span className="text-xs line-through text-text-muted">${originalPrice}</span>
            )}
            <span className="text-[1.25rem] font-bold text-text-primary">${product.price}</span>
          </div>

          <button
            onClick={handleAddToCart}
            className={`p-2.5 rounded-md cursor-pointer flex items-center justify-center transition-all duration-150 text-white hover:scale-105 ${
              added ? 'bg-success' : 'bg-primary hover:bg-primary-hover'
            }`}
            aria-label="Add to cart"
            title="Add to shopping bag"
          >
            {added ? <Check size={18} /> : <Plus size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
