import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCart, updateCartItem, deleteCartItem, getProducts } from '../api';
import { formatPrice } from '../utils/format';
import ProductCard from '../components/ui/ProductCard';

const BagPage = ({ onCartUpdate }) => {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState({ items: [], subtotal: 0, total: 0 });
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [recPage, setRecPage] = useState(0);
  const RECS_PER_PAGE = 4;

  // Fetch cart and product recommendations
  const fetchCartData = async () => {
    try {
      const data = await getCart();
      setCartData(data);
      if (onCartUpdate) {
        onCartUpdate();
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        await fetchCartData();
        
        // Fetch recommendations
        const products = await getProducts();
        setRecommendations(products);
      } catch (error) {
        console.error('Error fetching bag page data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleQtyChange = async (itemId, currentQty, increment) => {
    const targetQty = currentQty + increment;
    try {
      await updateCartItem(itemId, targetQty);
      await fetchCartData();
    } catch (error) {
      console.error('Error updating cart item quantity:', error);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await deleteCartItem(itemId);
      await fetchCartData();
    } catch (error) {
      console.error('Error removing cart item:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-400">
        Carregando sacola...
      </div>
    );
  }

  const items = cartData.items || [];

  return (
    <div className="bg-gray-50/50 min-h-screen flex flex-col">
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Cart Items Section */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <h1 className="text-2xl font-bold mb-8 text-black uppercase tracking-wide">Sacola</h1>
              
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <span className="material-symbols-outlined text-5xl text-gray-300 mb-2">shopping_bag</span>
                  <p className="font-semibold text-lg text-black">Sua sacola está vazia</p>
                  <p className="text-gray-500 text-sm mt-1 mb-8">Nenhum produto foi adicionado ainda.</p>
                  <Link 
                    to="/catalog" 
                    className="border-2 border-black px-8 py-3 font-bold uppercase hover:bg-black hover:text-white transition-colors tracking-wider text-sm inline-block"
                  >
                    Ir para o Catálogo
                  </Link>
                </div>
              ) : (
                <div>
                  {items.map(item => (
                    <div key={item.id} className="flex flex-col sm:flex-row gap-6 pb-8 border-b border-gray-100 mb-8">
                      {/* Image */}
                      <div className="w-32 h-32 sm:w-40 sm:h-40 flex-shrink-0 bg-gray-100 rounded-2xl overflow-hidden">
                        <img 
                          alt={item.name} 
                          className="w-full h-full object-cover mix-blend-multiply" 
                          src={item.image}
                        />
                      </div>
                      
                      {/* Item Info & Actions */}
                      <div className="flex flex-col flex-grow justify-between">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-bold text-lg text-gray-900">{item.name}</h3>
                            <p className="text-gray-500 text-sm mt-1">{item.subtitle}</p>
                            <p className="text-gray-500 text-sm mt-1 uppercase font-semibold">
                              {item.color} | {item.size}
                            </p>
                          </div>
                          <div className="font-sans font-bold text-black text-[13px]">
                            {formatPrice(item.price)}
                          </div>
                        </div>
                        
                        {/* Quantity and Delete */}
                        <div className="flex justify-between items-center mt-4 sm:mt-0">
                          <div className="flex items-center border border-gray-200 rounded-full px-3 py-1">
                            <button 
                              onClick={() => handleQtyChange(item.id, item.quantity, -1)}
                              aria-label="Diminuir quantidade" 
                              className="text-gray-500 hover:text-brand-purpleDark p-1 transition-colors"
                            >
                              <span className="material-symbols-outlined text-sm font-bold flex">remove</span>
                            </button>
                            <span className="px-4 text-sm font-medium text-black">{item.quantity}</span>
                            <button 
                              onClick={() => handleQtyChange(item.id, item.quantity, 1)}
                              aria-label="Aumentar quantidade" 
                              className="text-gray-500 hover:text-brand-purpleDark p-1 transition-colors"
                            >
                              <span className="material-symbols-outlined text-sm font-bold flex">add</span>
                            </button>
                          </div>
                          
                          <button 
                            onClick={() => handleRemoveItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1 text-xs uppercase tracking-widest font-bold"
                          >
                            <span className="material-symbols-outlined text-base">delete</span>
                            Remover
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {/* Warning Banner */}
                  <div className="flex items-center gap-2 text-[#C48721] bg-[#FDF9F0] p-4 rounded-xl mb-8">
                    <span className="material-symbols-outlined text-lg">info</span>
                    <span className="text-xs md:text-sm font-medium">Apenas algumas restantes. Compre logo.</span>
                  </div>
                  
                  <Link 
                    to="/catalog" 
                    className="text-sm font-semibold underline underline-offset-4 decoration-2 decoration-gray-900 text-gray-900 hover:text-brand-purpleDark transition-colors inline-block"
                  >
                    Continuar comprando
                  </Link>
                </div>
              )}
            </div>
          </div>
          
          {/* Order Summary Sidebar */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 sticky top-28">
              <h2 className="text-xl font-bold mb-6 text-black uppercase tracking-wide">Resumo</h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="text-gray-900 font-bold">
                    {formatPrice(cartData.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Transporte e Manuseio</span>
                  <span className="text-green-600 font-semibold">Grátis</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxa Estimada</span>
                  <span className="text-gray-400">—</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center py-4 border-t border-b border-gray-100 mb-8">
                <span className="font-bold text-black text-base uppercase">Total</span>
                <span className="font-bold text-lg text-black">
                  {formatPrice(cartData.total)}
                </span>
              </div>
              
              <button 
                onClick={() => {
                  if (items.length > 0) {
                    navigate('/checkout');
                  }
                }}
                disabled={items.length === 0}
                className={`w-full bg-brand-purpleDark hover:bg-brand-purpleHover text-white font-semibold py-4 rounded-full transition-colors flex items-center justify-center gap-2 group ${
                  items.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <span>Finalizar Compra</span>
                <span className="material-symbols-outlined text-sm font-bold group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          
        </div>

        {/* Recommended Products */}
        <section className="mt-24 mb-16">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-anton text-black">Você também pode gostar</h2>
            <div className="flex gap-2">
              <button
                onClick={() => setRecPage(p => p > 0 ? p - 1 : Math.ceil(recommendations.length / RECS_PER_PAGE) - 1)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
              >
                <span className="material-symbols-outlined text-sm">chevron_left</span>
              </button>
              <button
                onClick={() => setRecPage(p => p < Math.ceil(recommendations.length / RECS_PER_PAGE) - 1 ? p + 1 : 0)}
                className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-black hover:text-black transition-colors"
              >
                <span className="material-symbols-outlined text-sm">chevron_right</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendations.slice(recPage * RECS_PER_PAGE, recPage * RECS_PER_PAGE + RECS_PER_PAGE).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default BagPage;
