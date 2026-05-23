import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getProducts } from '../api';
import ProductCard from '../components/ui/ProductCard';

const CatalogPage = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [categories, setCategories] = useState({
    outerwear: false,
    tops: false,
    bottoms: false,
    accessories: false
  });
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [sortBy, setSortBy] = useState('Newest Arrivals');
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 9;

  // Load category from query string on mount/url change
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catQuery = params.get('category');
    if (catQuery) {
      const cats = catQuery.split(',');
      setCategories({
        outerwear: cats.includes('outerwear'),
        tops: cats.includes('tops'),
        bottoms: cats.includes('bottoms'),
        accessories: cats.includes('accessories')
      });
    } else {
      setCategories({
        outerwear: false,
        tops: false,
        bottoms: false,
        accessories: false
      });
    }
  }, [location.search]);

  // Fetch all products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter & Sort Logic
  useEffect(() => {
    let result = [...products];

    // Category Filter
    const activeCategories = Object.keys(categories).filter(key => categories[key]);
    if (activeCategories.length > 0) {
      result = result.filter(p => activeCategories.includes(p.category.toLowerCase()));
    }

    // Size Filter
    if (selectedSize) {
      result = result.filter(p => p.sizes && p.sizes.includes(selectedSize));
    }

    // Color Filter
    if (selectedColor) {
      result = result.filter(p => {
        if (!p.colors) return false;
        return p.colors.some(c => c.colorCode?.toLowerCase() === selectedColor.toLowerCase());
      });
    }

    // Sort Logic (client-side fallback in case backend sort didn't apply)
    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort((a, b) => {
        const aNew = a.badge === 'New Release' ? 1 : 0;
        const bNew = b.badge === 'New Release' ? 1 : 0;
        return bNew - aNew;
      });
    }

    setCurrentPage(1);
    setFilteredProducts(result);
  }, [products, categories, selectedSize, selectedColor, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const handleCategoryChange = (catName) => {
    setCategories(prev => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  const handleSizeClick = (size) => {
    setSelectedSize(prev => (prev === size ? null : size));
  };

  const handleColorClick = (colorName) => {
    setSelectedColor(prev => (prev === colorName ? null : colorName));
  };

  return (
    <div className="bg-white min-h-screen">
      <main className="max-w-[1440px] mx-auto px-6 md:px-12 py-10 min-h-screen flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="md:sticky md:top-24 flex flex-col gap-8">
            
            {/* Category Filter */}
            <div>
              <h3 className="font-anton text-xs tracking-widest text-black mb-4 uppercase">Category</h3>
              <ul className="flex flex-col gap-2 font-body-md text-sm">
                {Object.keys(categories).map(cat => (
                  <li key={cat}>
                    <label className="flex items-center gap-2 cursor-pointer group text-black font-medium">
                      <input 
                        checked={categories[cat]}
                        onChange={() => handleCategoryChange(cat)}
                        className="accent-black rounded-none w-4 h-4 border-2 border-black" 
                        type="checkbox"
                      />
                      <span className="group-hover:translate-x-1 transition-transform capitalize">{cat}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="w-full h-[1px] bg-black opacity-10"></div>
            
            {/* Size Filter */}
            <div>
              <h3 className="font-anton text-xs tracking-widest text-black mb-4 uppercase">Size</h3>
              <div className="grid grid-cols-4 gap-2">
                {['P', 'M', 'G', 'GG', 'XG'].map(size => (
                  <button 
                    key={size}
                    onClick={() => handleSizeClick(size)}
                    className={`border-2 border-black py-2 text-center text-xs font-bold transition-colors ${
                      selectedSize === size 
                        ? 'bg-black text-white' 
                        : 'bg-white text-black hover:bg-black hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="w-full h-[1px] bg-black opacity-10"></div>
            
            {/* Color Filter */}
            <div>
              <h3 className="font-anton text-xs tracking-widest text-black mb-4 uppercase">Color</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Black', code: '#000000' },
                  { name: 'White', code: '#ffffff' },
                  { name: 'Grafite', code: '#4a4a4a' },
                  { name: 'Brown', code: '#8B5A2B' },
                  { name: 'Khaki', code: '#C3B091' },
                  { name: 'Beige', code: '#F5F5DC' },
                  { name: 'Blue', code: '#4F46E5' },
                  { name: 'Slate', code: '#5d5f5f' },
                  { name: 'Stealth', code: '#2a2a2a' }
                ].map(color => (
                  <button 
                    key={color.name}
                    title={color.name}
                    onClick={() => handleColorClick(color.code)}
                    className={`w-8 h-8 border transition-all ${
                      selectedColor === color.code
                        ? 'outline outline-offset-2 outline-black' 
                        : 'border-gray-300 hover:outline hover:outline-offset-2 hover:outline-black'
                    }`}
                    style={{ backgroundColor: color.code }}
                  ></button>
                ))}
              </div>
            </div>
            
          </div>
        </aside>

        {/* Product Grid and Sort Section */}
        <section className="flex-grow">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 gap-4">
            <div>
              <h1 className="font-anton text-3xl md:text-4xl uppercase text-black">Todos os Produtos</h1>
              <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-semibold">
                {loading ? 'Carregando...' : `Mostrando ${filteredProducts.length} de ${products.length} itens`}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="font-anton text-xs tracking-widest uppercase text-black">Sort By</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="border-b-2 border-black bg-transparent font-bold py-1 px-2 focus:outline-none cursor-pointer text-sm"
              >
                <option value="Newest Arrivals">Newest Arrivals</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="h-64 flex items-center justify-center text-gray-400">Carregando catálogo...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-gray-400">
              <span className="material-symbols-outlined text-4xl mb-2">search_off</span>
              <p className="font-semibold text-lg text-black">Nenhum produto encontrado</p>
              <button 
                onClick={() => {
                  setCategories({ outerwear: false, tops: false, bottoms: false, accessories: false });
                  setSelectedSize(null);
                  setSelectedColor(null);
                }}
                className="mt-4 border-2 border-black px-6 py-2 text-xs font-bold hover:bg-black hover:text-white transition-colors"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 border-t border-black pt-8 flex justify-between items-center">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`font-anton text-xs tracking-widest flex items-center gap-2 transition-transform text-black ${
                  currentPage === 1 ? 'opacity-30 cursor-default' : 'hover:translate-x-[-4px]'
                }`}
              >
                <span className="material-symbols-outlined">arrow_back</span> ANTERIOR
              </button>
              <div className="flex gap-6 font-bold text-sm text-black">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <span
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`cursor-pointer transition-opacity ${
                      page === currentPage ? 'underline underline-offset-8' : 'opacity-35 hover:opacity-100'
                    }`}
                  >
                    {page}
                  </span>
                ))}
              </div>
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`font-anton text-xs tracking-widest flex items-center gap-2 transition-transform text-black ${
                  currentPage === totalPages ? 'opacity-30 cursor-default' : 'hover:translate-x-[4px]'
                }`}
              >
                PRÓXIMO <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          )}
        </section>

      </main>

      {/* Newsletter Bento Box */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-black text-white p-8 md:p-12 rounded-3xl">
          <div className="flex flex-col justify-center gap-4">
            <h2 className="font-anton text-4xl md:text-5xl uppercase leading-[0.9] tracking-wider">
              JOIN THE<br />INNER CIRCLE
            </h2>
            <p className="text-gray-400 text-sm max-w-sm">
              Early access to drops, exclusive archives, and urban intelligence reports delivered to your inbox.
            </p>
          </div>
          <div className="flex flex-col justify-center gap-6">
            <div className="relative">
              <label className="font-anton text-[10px] tracking-widest text-gray-400 block mb-2">EMAIL ADDRESS</label>
              <input 
                className="w-full bg-transparent border-b-2 border-white text-white py-4 font-bold placeholder:text-gray-600 focus:outline-none uppercase text-sm" 
                placeholder="ENTER YOUR EMAIL" 
                type="email"
              />
              <button className="absolute bottom-4 right-0 font-bold hover:translate-x-2 transition-transform">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input className="accent-white rounded-none w-4 h-4 border-2 border-white bg-transparent" type="checkbox" />
                <span className="text-[10px] text-gray-400 tracking-wider">I AGREE TO THE PRIVACY POLICY</span>
              </label>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CatalogPage;
