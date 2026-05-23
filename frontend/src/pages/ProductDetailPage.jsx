import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById, getProducts, addToCart } from '../api';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/ui/ProductCard';

const ProductDetailPage = ({ onCartUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [recPage, setRecPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const RECS_PER_PAGE = 4;

  // Selection States
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [addingToCart, setAddingToCart] = useState(false);
  const [notification, setNotification] = useState('');

  // Fetch product data
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        // Resolve ID mapping in case it's a query variant (e.g. nike-therma-fit?color=Beige)
        const baseId = id.split('?')[0];
        const data = await getProductById(baseId);
        setProduct(data);
        
        // Initialize selections
        if (data.colors && data.colors.length > 0) {
          setSelectedColor(data.colors[0]);
          setActiveImage(data.colors[0].image);
        } else if (data.images && data.images.length > 0) {
          setActiveImage(data.images[0]);
        }
        
        if (data.sizes && data.sizes.length > 0) {
          setSelectedSize(data.sizes[0]);
        }

        // Fetch recommendations (exclude current product)
        const allProducts = await getProducts();
        const filteredRecs = allProducts.filter(p => p.id !== baseId);
        setRecommendations(filteredRecs.slice(0, 8));
      } catch (error) {
        console.error('Error fetching product details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
    setRecPage(0);
  }, [id]);

  const totalRecPages = Math.max(1, Math.ceil(recommendations.length / RECS_PER_PAGE));
  const recStart = recPage * RECS_PER_PAGE;
  const visibleRecs = recommendations.slice(recStart, recStart + RECS_PER_PAGE);

  const prevRecs = () => setRecPage(p => p > 0 ? p - 1 : totalRecPages - 1);
  const nextRecs = () => setRecPage(p => p < totalRecPages - 1 ? p + 1 : 0);

  // Adjust active image when color changes
  const handleColorSelect = (color) => {
    setSelectedColor(color);
    if (color.image) {
      setActiveImage(color.image);
    }
  };

  const handleQtyChange = (val) => {
    const newQty = quantity + val;
    if (newQty > 0) {
      setQuantity(newQty);
    }
  };

  const handleAddToCartClick = async (goToBag = false) => {
    if (!product) return;
    
    try {
      setAddingToCart(true);
      const cartItem = {
        productId: product.id,
        name: product.name,
        subtitle: product.subtitle,
        color: selectedColor ? selectedColor.name : '',
        size: selectedSize || '',
        price: product.price,
        currency: product.currency,
        quantity: quantity,
        image: activeImage || (product.images && product.images[0])
      };

      await addToCart(cartItem);
      
      setNotification('Adicionado à sacola!');
      setTimeout(() => setNotification(''), 3000);
      
      if (onCartUpdate) {
        onCartUpdate(!goToBag);
      }

      if (goToBag) {
        navigate('/bag');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-400">
        Carregando detalhes do produto...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black">
        <span className="material-symbols-outlined text-5xl text-gray-400 mb-2">sentiment_dissatisfied</span>
        <h2 className="font-anton text-2xl uppercase">Produto não encontrado</h2>
        <Link to="/catalog" className="mt-4 border-2 border-black px-6 py-2 font-bold uppercase hover:bg-black hover:text-white transition-colors">
          Voltar ao Catálogo
        </Link>
      </div>
    );
  }

  const formattedPrice = formatPrice(product.price);

  return (
    <div className="bg-white min-h-screen flex flex-col">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 bg-black text-white px-6 py-4 rounded-xl shadow-2xl z-50 flex items-center gap-3 animate-bounce">
          <span className="material-symbols-outlined text-green-400">check_circle</span>
          <span className="text-sm font-semibold uppercase tracking-wider">{notification}</span>
        </div>
      )}

      {/* Main Product Info Section */}
      <main className="flex-grow max-w-[1440px] mx-auto px-6 md:px-12 py-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
            
            {/* Thumbnails — use colors as primary source, fall back to images */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-20 shrink-0">
              {(product.colors && product.colors.length > 0 ? product.colors : product.images || []).map((item, idx) => {
                const isColor = item.name !== undefined;
                const thumbSrc = isColor ? item.image : item;
                const isActive = isColor
                  ? selectedColor?.name === item.name
                  : activeImage === item;
                const handleClick = isColor
                  ? () => handleColorSelect(item)
                  : () => setActiveImage(item);
                return (
                  <button 
                    key={idx}
                    onClick={handleClick}
                    className={`w-16 h-20 md:w-full md:h-24 bg-brand-bg rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                      isActive ? 'border-black' : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img alt={isColor ? item.name : `Thumbnail ${idx + 1}`} className="w-full h-full object-cover" src={thumbSrc} />
                  </button>
                );
              })}
            </div>

            {/* Main Image */}
            <div className="flex-grow bg-[#EFEFEF] rounded-2xl overflow-hidden relative aspect-[3/4]">
              <img 
                alt={product.name} 
                className="w-full h-full object-cover object-center transition-transform duration-700" 
                src={activeImage}
              />
              {product.badge && (
                <div className="absolute top-4 left-4 bg-black text-white px-4 py-1 text-xs font-bold uppercase tracking-widest">
                  {product.badge}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Selections & Actions */}
          <div className="lg:col-span-5 flex flex-col pt-4">
            <h1 className="text-4xl md:text-5xl font-anton mb-2 text-black">{product.name}</h1>
            <p className="text-gray-500 text-lg mb-4 font-medium">{product.subtitle}</p>
            <p className="text-2xl font-bold mb-8 text-black">{formattedPrice}</p>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold text-sm uppercase text-gray-500 tracking-wider mb-3">Selecione a cor</h3>
                <div className="flex gap-4">
                  {product.colors.map(color => (
                    <button 
                      key={color.name}
                      onClick={() => handleColorSelect(color)}
                      className={`color-swatch w-16 h-20 border rounded-xl overflow-hidden ${
                        selectedColor?.name === color.name ? 'color-swatch-selected' : ''
                      }`}
                    >
                      <img alt={color.name} className="w-full h-full object-cover" src={color.image} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold text-sm uppercase text-gray-500 tracking-wider mb-3">Selecionar tamanho</h3>
                <div className="grid grid-cols-3 gap-3">
                  {product.sizes.map(size => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`size-btn py-3 border text-sm font-bold focus:outline-none ${
                        selectedSize === size ? 'size-btn-selected' : 'border-gray-200 hover:border-black text-black'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div className="mb-10">
              <h3 className="font-semibold text-sm uppercase text-gray-500 tracking-wider mb-3">Quantidade</h3>
              <div className="inline-flex items-center border border-gray-200 rounded-xl h-12 w-32">
                <button 
                  onClick={() => handleQtyChange(-1)}
                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black focus:outline-none"
                >
                  <span className="material-symbols-outlined text-sm font-bold">remove</span>
                </button>
                <span className="flex-1 text-center font-bold text-black">{quantity}</span>
                <button 
                  onClick={() => handleQtyChange(1)}
                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black focus:outline-none"
                >
                  <span className="material-symbols-outlined text-sm font-bold">add</span>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button 
                disabled={addingToCart}
                onClick={() => handleAddToCartClick(false)}
                className="btn-secondary flex-1 py-4 px-6 rounded-full font-bold text-sm tracking-wider uppercase border border-black hover:bg-black hover:text-white transition-colors duration-300"
              >
                {addingToCart ? 'Adicionando...' : 'Adicionar à sacola'}
              </button>
              <button 
                disabled={addingToCart}
                onClick={() => handleAddToCartClick(true)}
                className="btn-primary flex-1 py-4 px-6 rounded-full font-bold text-sm tracking-wider uppercase bg-brand-blue text-white hover:bg-black transition-colors duration-300"
              >
                Comprar agora
              </button>
            </div>

            {/* Product Description */}
            <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed border-t border-gray-100 pt-6">
              <p>{product.description}</p>
            </div>

          </div>
        </div>
      </main>

      {/* Recommendations Section */}
      <section className="border-t border-gray-100 pt-16 pb-20 max-w-[1440px] mx-auto px-6 md:px-12 w-full">
        <div className="flex justify-between items-end mb-8">
          <h2 className="text-3xl font-anton text-black">Você também pode gostar</h2>
          <div className="flex items-center gap-4">
            <Link to="/catalog" className="text-sm font-semibold border-b-2 border-black pb-1 hover:text-brand-purple hover:border-brand-purple transition-colors uppercase tracking-wider">
              Ver todos
            </Link>
            <div className="flex gap-2">
              <button onClick={prevRecs} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors">
                <span className="material-symbols-outlined text-sm font-bold">chevron_left</span>
              </button>
              <button onClick={nextRecs} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors">
                <span className="material-symbols-outlined text-sm font-bold">chevron_right</span>
              </button>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleRecs.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetailPage;
