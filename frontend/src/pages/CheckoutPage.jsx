import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { getCart, clearCart, createOrder } from '../api';
import { formatPrice } from '../utils/format';

const CheckoutPage = ({ onCartUpdate }) => {
  const navigate = useNavigate();
  const [cartData, setCartData] = useState({ items: [], subtotal: 0, total: 0 });
  const [loading, setLoading] = useState(true);
  const [addressOption, setAddressOption] = useState('saved'); // 'saved' or 'new'
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Form States
  const [form, setForm] = useState({
    email: '',
    firstName: '',
    lastName: '',
    cpf: '',
    phone: '',
    cep: '',
    address: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: '',
  });

  useEffect(() => {
    const fetchCartData = async () => {
      try {
        setLoading(true);
        const data = await getCart();
        setCartData(data);
      } catch (error) {
        console.error('Error fetching checkout cart:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCartData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (items.length === 0) {
      alert('Sua sacola está vazia. Adicione produtos antes de finalizar a compra.');
      return;
    }
    
    // Simulate payment / checkout completion
    try {
      // Save order on backend
      const order = await createOrder({
        items: cartData.items,
        subtotal: cartData.subtotal,
        total: cartData.total,
        currency: cartData.currency,
        shippingInfo: { ...form }
      });

      setOrderNumber(order.id);

      // Clear cart on backend
      await clearCart();

      // Update header badge
      if (onCartUpdate) {
        onCartUpdate();
      }

      setCheckoutSuccess(true);
    } catch (error) {
      console.error('Error completing checkout:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-gray-400">
        Carregando identificação...
      </div>
    );
  }

  const items = cartData.items || [];

  if (checkoutSuccess) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center border border-gray-100">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <span className="material-symbols-outlined text-4xl">check_circle</span>
          </div>
          <h2 className="font-anton text-3xl uppercase text-black mb-2">Pedido Recebido!</h2>
          <p className="text-gray-500 text-sm mb-6">
            Obrigado pela sua compra. Seu pedido foi processado com sucesso.
          </p>
          <div className="bg-gray-50 p-4 rounded-2xl mb-8 border border-gray-100 text-left">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Número do Pedido</span>
              <span className="text-sm font-bold text-black">{orderNumber}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Previsão de Entrega</span>
              <span className="text-sm font-bold text-black">4 a 7 dias úteis</span>
            </div>
          </div>
          <Link 
            to="/" 
            className="block w-full bg-brand-indigo hover:bg-brand-indigoHover text-white font-bold py-4 rounded-xl transition-all duration-200 uppercase tracking-widest text-sm"
          >
            Voltar para a Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen flex flex-col">
      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Checkout Progress Bar */}
        <nav aria-label="Progress" className="flex items-center justify-center mb-12 max-w-2xl mx-auto">
          <ol className="flex items-center w-full" role="list">
            {/* Step 1: Sacola */}
            <li className="relative flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white">
                <span className="material-symbols-outlined text-sm font-bold">check</span>
              </div>
              <span className="ml-3 text-xs md:text-sm font-medium text-gray-500">Sacola</span>
            </li>
            <li className="flex-grow mx-4 h-0.5 bg-green-500"></li>
            
            {/* Step 2: Identificação */}
            <li className="relative flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-green-500 text-green-500 font-bold text-sm">2</div>
              <span className="ml-3 text-xs md:text-sm font-bold text-gray-900">Identificação</span>
            </li>
            <li className="flex-grow mx-4 h-0.5 bg-gray-200"></li>
            
            {/* Step 3: Pagamento */}
            <li className="relative flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-400 text-sm">3</div>
              <span className="ml-3 text-xs md:text-sm font-medium text-gray-400">Pagamento</span>
            </li>
          </ol>
        </nav>

        {/* Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Identification Form */}
          <section className="lg:col-span-7 bg-white p-6 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-8 text-black uppercase tracking-wide">Identificação</h2>
            
            <div className="space-y-4 mb-10">
              {/* Saved Address Radio Option */}
              <label className={`flex items-center justify-between p-6 border-2 rounded-xl cursor-pointer transition-colors ${
                addressOption === 'saved' ? 'border-brand-indigo bg-indigo-50/20' : 'border-gray-100 hover:border-gray-200'
              }`}>
                <div className="flex items-start gap-4">
                  <input 
                    checked={addressOption === 'saved'}
                    onChange={() => setAddressOption('saved')}
                    name="address_option"
                    className="mt-1 w-5 h-5 text-brand-indigo focus:ring-brand-indigo border-gray-300"
                    type="radio"
                  />
                  <div className="text-sm leading-relaxed text-gray-900 font-medium">
                    Satoshi, Rua Pitangueira, 842, Apto 15A, Jardim das Flores,<br />
                    05845-230, São Paulo, SP, Brasil
                  </div>
                </div>
                <button type="button" className="text-sm font-bold underline ml-4 text-brand-indigo">Alterar</button>
              </label>

              {/* Add New Address Option */}
              <label className={`flex items-center gap-4 p-6 border-2 rounded-xl cursor-pointer transition-colors ${
                addressOption === 'new' ? 'border-brand-indigo bg-indigo-50/20' : 'border-gray-100 hover:border-gray-200'
              }`}>
                <input 
                  checked={addressOption === 'new'}
                  onChange={() => setAddressOption('new')}
                  name="address_option"
                  className="w-5 h-5 text-brand-indigo focus:ring-brand-indigo border-gray-300"
                  type="radio"
                />
                <span className="text-sm font-medium text-gray-900">Adicionar novo endereço</span>
              </label>
            </div>

            {/* Form Fields */}
            {addressOption === 'new' && (
              <div className="border-t border-gray-100 pt-8 mt-8">
                <h3 className="text-lg font-bold mb-6 text-black uppercase tracking-wide">Adicionar novo</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input 
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Email" 
                      required
                      type="email"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      name="firstName"
                      value={form.firstName}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Primeiro Nome" 
                      required
                      type="text"
                    />
                    <input 
                      name="lastName"
                      value={form.lastName}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Sobrenome" 
                      required
                      type="text"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      name="cpf"
                      value={form.cpf}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="CPF/CNPJ" 
                      required
                      type="text"
                    />
                    <input 
                      name="phone"
                      value={form.phone}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Telefone Celular" 
                      required
                      type="tel"
                    />
                  </div>
                  <div>
                    <input 
                      name="cep"
                      value={form.cep}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="CEP" 
                      required
                      type="text"
                    />
                  </div>
                  <div>
                    <input 
                      name="address"
                      value={form.address}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Endereço" 
                      required
                      type="text"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input 
                      name="number"
                      value={form.number}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Número" 
                      required
                      type="text"
                    />
                    <input 
                      name="complement"
                      value={form.complement}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Complemento" 
                      type="text"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input 
                      name="neighborhood"
                      value={form.neighborhood}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Bairro" 
                      required
                      type="text"
                    />
                    <input 
                      name="city"
                      value={form.city}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Cidade" 
                      required
                      type="text"
                    />
                    <input 
                      name="state"
                      value={form.state}
                      onChange={handleInputChange}
                      className="w-full p-4 border border-gray-200 rounded-lg focus:ring-1 focus:ring-brand-indigo focus:border-brand-indigo text-black" 
                      placeholder="Estado" 
                      required
                      type="text"
                    />
                  </div>
                  <div className="flex items-center gap-3 pt-2">
                    <input className="w-5 h-5 rounded border-gray-300 text-brand-indigo focus:ring-brand-indigo" id="save-info" type="checkbox" />
                    <label className="text-sm font-medium text-gray-700 cursor-pointer" htmlFor="save-info">Salvar minhas informações para próxima vez</label>
                  </div>
                  <div className="pt-6">
                    <button className="w-full bg-brand-indigo hover:bg-brand-indigoHover text-white font-bold py-4 rounded-xl transition-all duration-200 text-lg shadow-md uppercase tracking-wider" type="submit">
                      Continuar com o pagamento
                    </button>
                  </div>
                </form>
              </div>
            )}

            {addressOption === 'saved' && (
              <form onSubmit={handleSubmit} className="pt-6">
                <button
                  type="submit"
                  disabled={items.length === 0}
                  className={`w-full text-white font-bold py-4 rounded-xl transition-all duration-200 text-lg shadow-md uppercase tracking-wider ${
                    items.length === 0
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-brand-indigo hover:bg-brand-indigoHover'
                  }`}
                >
                  Continuar com o pagamento
                </button>
              </form>
            )}
          </section>

          {/* Right Column - Order Summary Aside */}
          <aside className="lg:col-span-5 bg-white p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-black uppercase tracking-wide">Resumo do pedido</h2>
              <Link to="/bag" className="text-sm font-bold underline text-brand-indigo">Editar</Link>
            </div>
            
            {/* Price Breakdown */}
            <div className="space-y-4 mb-10 pb-10 border-b border-gray-100">
              <div className="flex justify-between text-base text-gray-600 font-medium">
                <span>Subtotal</span>
                <span className="text-black font-semibold">{formatPrice(cartData.subtotal)}</span>
              </div>
              <div className="flex justify-between text-base text-gray-600 font-medium">
                <span>Transporte e Manuseio</span>
                <span className="text-green-600 font-semibold">Grátis</span>
              </div>
              <div className="flex justify-between text-base text-gray-600 font-medium">
                <span>Taxa Estimada</span>
                <span className="text-gray-400">—</span>
              </div>
              <div className="flex justify-between text-lg font-black pt-4 border-t border-gray-100 mt-2 text-black uppercase">
                <span>Total</span>
                <span>{formatPrice(cartData.total)}</span>
              </div>
            </div>

            {/* Product List */}
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                  </div>
                  <div className="flex-grow flex flex-col justify-center">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-base text-black">{item.name}</h3>
                      <div className="font-sans font-bold text-black text-sm">
                        {formatPrice(item.price)}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{item.subtitle}</p>
                    <p className="text-xs text-gray-500 uppercase font-semibold">
                      {item.color} | {item.size} | {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
              {items.length === 0 && (
                <p className="text-gray-400 text-sm text-center">Nenhum item na sacola</p>
              )}
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
