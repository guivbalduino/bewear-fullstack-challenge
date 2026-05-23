import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOrders } from '../api';
import { formatPrice } from '../utils/format';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="bg-gray-50/50 min-h-screen flex flex-col">
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <h1 className="text-2xl font-bold mb-8 text-black uppercase tracking-wide">Meus Pedidos</h1>

        {loading ? (
          <div className="h-64 flex items-center justify-center text-gray-400">
            Carregando pedidos...
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100">
            <span className="material-symbols-outlined text-5xl text-gray-300 mb-2">receipt_long</span>
            <p className="font-semibold text-lg text-black">Nenhum pedido encontrado</p>
            <p className="text-gray-500 text-sm mt-1 mb-8">Você ainda não realizou nenhuma compra.</p>
            <Link
              to="/catalog"
              className="border-2 border-black px-8 py-3 font-bold uppercase hover:bg-black hover:text-white transition-colors tracking-wider text-sm inline-block"
            >
              Ir para o Catálogo
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Pedido</p>
                    <p className="font-bold text-black text-lg">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-bold">Status</p>
                    <span className="text-green-600 font-bold text-sm uppercase">Confirmado</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 text-sm text-gray-500 mb-4">
                  <span>Previsão: {order.estimatedDelivery}</span>
                  <span>Itens: {order.items.length}</span>
                  <span className="font-bold text-black">{formatPrice(order.total)}</span>
                </div>

                {order.items.slice(0, 3).map(item => (
                  <div key={item.id} className="flex items-center gap-4 py-3 border-t border-gray-50">
                    <div className="w-14 h-14 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                      <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-black text-sm truncate">{item.name}</p>
                      <p className="text-xs text-gray-400">{item.color} | {item.size} | Qtd: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-black text-sm">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                ))}
                {order.items.length > 3 && (
                  <p className="text-xs text-gray-400 pt-2">+{order.items.length - 3} item(ns)</p>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default OrdersPage;
