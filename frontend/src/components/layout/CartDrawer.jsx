import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCart, updateCartItem, deleteCartItem } from '../../api';
import { formatPrice } from '../../utils/format';

const CartDrawer = ({ isOpen, onClose, onCartUpdate }) => {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState({ items: [], subtotal: 0, total: 0 });
  const [loading, setLoading] = useState(false);
  const panelRef = useRef(null);

  // Fetch cart data when drawer opens or is updated
  const fetchCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      setCartData(data);
    } catch (error) {
      console.error('Error fetching cart in drawer:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCart();
      // Disable body scroll when drawer is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Support ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleQtyChange = async (itemId, currentQty, increment) => {
    const targetQty = currentQty + increment;
    try {
      await updateCartItem(itemId, targetQty);
      await fetchCart();
      if (onCartUpdate) {
        onCartUpdate();
      }
    } catch (error) {
      console.error('Error updating item qty in drawer:', error);
    }
  };

  const handleRemoveItem = async (itemId) => {
    try {
      await deleteCartItem(itemId);
      await fetchCart();
      if (onCartUpdate) {
        onCartUpdate();
      }
    } catch (error) {
      console.error('Error removing item in drawer:', error);
    }
  };

  const handleCheckoutClick = () => {
    onClose();
    navigate('/checkout');
  };

  const items = cartData.items || [];

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        aria-hidden="true" 
        className={`fixed inset-0 bg-black/30 z-40 transition-opacity duration-300 ease-in-out ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Slide-over Drawer Panel */}
      <div 
        ref={panelRef}
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out sm:rounded-l-2xl sm:my-4 sm:mr-4 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-[#e2e2e2] shrink-0">
          <div className="flex items-center gap-2 text-black">
            <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
            <h2 className="font-sans text-[18px] font-bold">Sacola</h2>
          </div>
          <button 
            onClick={onClose}
            aria-label="Close cart" 
            className="p-2 rounded-full bg-[#f3f3f3] hover:bg-[#eeeeee] transition-colors flex items-center justify-center text-black focus:outline-none"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-8">
          {loading && items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
              Carregando itens...
            </div>
          ) : items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
              <span className="material-symbols-outlined text-5xl text-gray-300 mb-2">shopping_bag</span>
              <p className="font-semibold text-base text-black">Sua sacola está vazia</p>
              <p className="text-gray-400 text-xs mt-1 mb-6">Nenhum produto foi adicionado ainda.</p>
              <button 
                onClick={onClose}
                className="border-2 border-black px-6 py-2.5 font-bold uppercase hover:bg-black hover:text-white transition-colors tracking-wider text-xs"
              >
                Continuar Comprando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 items-start pb-4 border-b border-[#f3f3f3] last:border-b-0">
                {/* Product Thumbnail */}
                <div className="w-20 h-24 bg-[#f3f3f3] rounded-lg overflow-hidden shrink-0">
                  <img 
                    alt={item.name} 
                    className="w-full h-full object-cover object-center mix-blend-multiply" 
                    src={item.image} 
                  />
                </div>

                {/* Item Details */}
                <div className="flex-1 flex flex-col justify-between h-24">
                  <div>
                    <h3 className="font-sans font-bold text-black text-sm">{item.name}</h3>
                    <p className="font-sans text-gray-500 text-[12px] mt-0.5">{item.subtitle}</p>
                    <p className="font-sans text-gray-400 text-[10px] uppercase font-semibold mt-0.5">
                      {item.color} | Tam. {item.size}
                    </p>
                  </div>
                  
                  {/* Quantity and Actions */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center border border-[#e2e2e2] rounded-full px-1.5 h-8">
                      <button 
                        onClick={() => handleQtyChange(item.id, item.quantity, -1)}
                        aria-label="Diminuir quantidade" 
                        className="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-black focus:outline-none"
                      >
                        {item.quantity === 1 ? (
                          <span className="material-symbols-outlined text-[15px] font-bold">delete</span>
                        ) : (
                          <span className="material-symbols-outlined text-[15px] font-bold">remove</span>
                        )}
                      </button>
                      <span className="font-sans w-8 text-center text-xs font-bold text-black">{item.quantity}</span>
                      <button 
                        onClick={() => handleQtyChange(item.id, item.quantity, 1)}
                        aria-label="Aumentar quantidade" 
                        className="w-6 h-6 flex items-center justify-center text-black hover:bg-[#f3f3f3] rounded-full focus:outline-none"
                      >
                        <span className="material-symbols-outlined text-[15px] font-bold">add</span>
                      </button>
                    </div>

                    {/* Price and Delete Icon */}
                    <div className="flex items-center gap-3">
                      <div className="font-sans font-bold text-black text-[13px]">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      {item.quantity > 1 && (
                        <button 
                          onClick={() => handleRemoveItem(item.id)}
                          aria-label="Remover item" 
                          className="text-gray-400 hover:text-red-500 transition-colors focus:outline-none"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer (Checkout Summary) */}
        {items.length > 0 && (
          <div className="border-t border-[#e2e2e2] px-6 py-6 bg-white mt-auto shrink-0 pb-8 sm:pb-6 rounded-b-2xl">
            <div className="flex justify-between items-center mb-6">
              <span className="font-sans font-bold text-black text-sm uppercase tracking-wide">Subtotal</span>
              <span className="font-sans font-bold text-black text-base">
                {formatPrice(cartData.subtotal)}
              </span>
            </div>
            
            <button 
              onClick={handleCheckoutClick}
              className="w-full bg-brand-purple hover:bg-brand-purpleHover text-white font-sans font-bold py-4 rounded-full transition-colors mb-4 text-sm uppercase tracking-wider focus:outline-none"
            >
              Finalizar a compra
            </button>
            
            <div className="text-center">
              <button 
                onClick={onClose}
                className="font-sans text-xs text-black underline font-semibold hover:text-gray-600 transition-colors focus:outline-none"
              >
                Continuar comprando
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
