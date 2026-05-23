import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../../utils/format';

const ProductCard = ({ product }) => {
  const { id, name, subtitle, price, badge, colors, images } = product;

  const mainImage = colors && colors.length > 0 && colors[0].image
    ? colors[0].image
    : (images && images.length > 0 ? images[0] : '');

  const formattedPrice = formatPrice(price);

  return (
    <Link to={`/product/${id}`} className="product-card group cursor-pointer block">
      <div className="relative overflow-hidden aspect-[3/4] bg-high-gray mb-4 rounded-2xl">
        <img 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src={mainImage}
        />
        
        {/* Quick Add Overlay on Hover */}
        <div className="product-image-overlay absolute inset-0 bg-black bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white text-black px-8 py-3 font-semibold uppercase tracking-widest text-[10px] hover:bg-black hover:text-white transition-colors duration-200 shadow-md">
            Ver Detalhes
          </button>
        </div>

        {/* Badge */}
        {badge && (
          <div className="absolute top-4 left-4 bg-black text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
            {badge}
          </div>
        )}
      </div>
      
      {/* Product Details */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-anton text-lg uppercase leading-none text-black tracking-wide">
            {name}
          </h3>
          <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-medium">
            {subtitle || `${product.category} / ${colors?.[0]?.name || ''}`}
          </p>
        </div>
        <p className="font-bold text-lg text-black">{formattedPrice}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
