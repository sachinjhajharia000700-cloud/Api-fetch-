import { useSelector, useDispatch } from 'react-redux';
import { ChevronDown } from 'lucide-react';
import { setSelectedCategory, setSortOption } from '../redux/productsSlice';

function FilterBar() {
  const dispatch = useDispatch();

  const categories = useSelector((state) => state.products.categories);
  const selectedCategory = useSelector((state) => state.products.selectedCategory);
  const sortOption = useSelector((state) => state.products.sortOption);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between flex-wrap gap-4">
        {/* Horizontal Category Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-2 max-w-full scrollbar-thin">
          <button
            onClick={() => dispatch(setSelectedCategory(''))}
            className={`whitespace-nowrap px-5 py-2 rounded-full border text-xs font-medium cursor-pointer capitalize transition-all duration-150 ${
              selectedCategory === ''
                ? 'bg-primary text-white border-primary shadow-[0_4px_10px_rgba(99,102,241,0.3)] font-semibold'
                : 'border-border-custom bg-bg-surface text-text-secondary hover:bg-bg-surface-hover hover:border-border-focus'
            }`}
          >
            All Products
          </button>
          
          {categories.map((category) => {
            const slug = typeof category === 'object' ? category.slug : category;
            const name = typeof category === 'object' ? category.name : category;
            
            return (
              <button
                key={slug}
                onClick={() => dispatch(setSelectedCategory(slug))}
                className={`whitespace-nowrap px-5 py-2 rounded-full border text-xs font-medium cursor-pointer capitalize transition-all duration-150 ${
                  selectedCategory === slug
                    ? 'bg-primary text-white border-primary shadow-[0_4px_10px_rgba(99,102,241,0.3)] font-semibold'
                    : 'border-border-custom bg-bg-surface text-text-secondary hover:bg-bg-surface-hover hover:border-border-focus'
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        {/* Sort Select Dropdown */}
        <div className="relative flex items-center">
          <select
            value={sortOption}
            onChange={(e) => dispatch(setSortOption(e.target.value))}
            className="pr-8 pl-4 py-2 rounded-md border border-border-custom bg-bg-surface text-text-primary font-sans text-sm cursor-pointer appearance-none outline-none transition-all duration-150 focus:border-primary"
            aria-label="Sort products"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="discount">Biggest Discount</option>
          </select>
          <ChevronDown className="absolute right-3 pointer-events-none text-text-muted" size={16} />
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
