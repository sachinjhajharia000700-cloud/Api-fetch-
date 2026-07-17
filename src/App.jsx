import { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import AuthModal from './components/AuthModal';
import MobileMenu from './components/MobileMenu';
import Chatbot from './components/Chatbot';
import { RefreshCw } from 'lucide-react';
import { fetchProductsAndCategories, setSearchQuery, setSelectedCategory } from './redux/productsSlice';

function App() {
  const dispatch = useDispatch();

  // --- Selectors ---
  const { items: products, loading, error, selectedCategory, searchQuery, sortOption } = useSelector(
    (state) => state.products
  );
  const theme = useSelector((state) => state.theme.value);
  const cart = useSelector((state) => state.cart.items);
  const wishlist = useSelector((state) => state.wishlist.items);
  const selectedProduct = useSelector((state) => state.ui.selectedProduct);

  // --- API Fetching ---
  useEffect(() => {
    dispatch(fetchProductsAndCategories());
  }, [dispatch]);

  // --- DOM Theme Side Effect ---
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // --- Cart LocalStorage Side Effect ---
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // --- Wishlist LocalStorage Side Effect ---
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // --- Filtering & Sorting Logic ---
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Category Filter
    if (selectedCategory) {
      result = result.filter(
        (product) => product.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Search Query Filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.brand?.toLowerCase().includes(query)
      );
    }

    // Sorting
    switch (sortOption) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        result.sort((a, b) => b.discountPercentage - a.discountPercentage);
        break;
      default:
        break;
    }

    return result;
  }, [products, selectedCategory, searchQuery, sortOption]);

  return (
    <div className="w-full pt-[70px] flex flex-col min-h-screen">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Storefront Layout */}
      <main className="max-w-[1400px] mx-auto p-4 md:p-8 w-full flex flex-col gap-8">
        {/* Controls: categories scroll list and sorting */}
        {!loading && !error && <FilterBar />}

        {/* Loading Spinner */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="border border-border-custom rounded-lg bg-bg-surface overflow-hidden h-[400px] flex flex-col p-4 gap-4 shadow-sm">
                <div className="h-[200px] bg-border-custom rounded-md animate-pulse" />
                <div className="h-6 w-[80%] bg-border-custom rounded animate-pulse" />
                <div className="h-4 w-[90%] bg-border-custom rounded animate-pulse" />
                <div className="h-4 w-[60%] bg-border-custom rounded animate-pulse" />
                <div className="h-7 w-[40%] bg-border-custom rounded animate-pulse" />
              </div>
            ))}
          </div>
        )}

        {/* Error Handling State */}
        {error && (
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-4 text-text-muted">
            <p className="text-danger font-semibold">Error loading products: {error}</p>
            <button
              onClick={() => dispatch(fetchProductsAndCategories())}
              className="whitespace-nowrap px-5 py-2 rounded-full bg-primary text-white border-primary shadow-[0_4px_10px_rgba(99,102,241,0.3)] font-semibold transition-all duration-150 hover:bg-primary-hover flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw size={16} />
              Retry Fetching
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
            {filteredAndSortedProducts.length > 0 ? (
              filteredAndSortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-16 px-8 text-text-muted gap-4">
                <h3 className="text-text-primary text-xl font-semibold m-0">No products found</h3>
                <p className="m-0">Try modifying your search or choosing another category.</p>
                <button
                  onClick={() => {
                    dispatch(setSearchQuery(''));
                    dispatch(setSelectedCategory(''));
                  }}
                  className="whitespace-nowrap px-5 py-2 rounded-full bg-primary text-white border-primary shadow-[0_4px_10px_rgba(99,102,241,0.3)] font-semibold transition-all duration-150 hover:bg-primary-hover mt-2 cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Detail Modal Component */}
      {selectedProduct && <ProductModal key={selectedProduct.id} />}

      {/* Shopping Cart Drawer Sidebar */}
      <CartDrawer />

      {/* Wishlist Drawer Sidebar */}
      <WishlistDrawer />

      {/* Authentication Modal */}
      <AuthModal />

      {/* Mobile Opaque Menu Page Cover */}
      <MobileMenu />

      {/* Floating AI Assistant Chatbot */}
      <Chatbot />
    </div>
  );
}

export default App;
