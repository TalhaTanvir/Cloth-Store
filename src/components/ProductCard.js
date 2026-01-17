import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingBag, FiEye } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { openCart } from '../store/uiSlice';

const ProductCard = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    const size = selectedSize || product.sizes[0];
    
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: size,
    }));
    
    dispatch(openCart());
  };

  return (
    <div
      className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`}>
        {/* Product Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          {/* Overlay Actions */}
          <div className={`absolute inset-0 bg-black/40 flex items-center justify-center space-x-3 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={handleAddToCart}
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110"
              aria-label="Add to cart"
            >
              <FiShoppingBag className="w-5 h-5" />
            </button>
            <Link
              to={`/product/${product.id}`}
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-accent hover:text-white transition-all duration-300 transform hover:scale-110"
              aria-label="Quick view"
            >
              <FiEye className="w-5 h-5" />
            </Link>
            <button
              className="bg-white text-gray-900 p-3 rounded-full hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110"
              aria-label="Add to wishlist"
            >
              <FiHeart className="w-5 h-5" />
            </button>
          </div>

          {/* Badge */}
          {product.featured && (
            <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 text-xs font-semibold rounded-full">
              Featured
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
            {product.category}
          </p>
          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          
          {/* Price */}
          <div className="flex items-center justify-between">
            <p className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </p>
            
            {/* Size Selector */}
            <div className="flex space-x-1">
              {product.sizes.slice(0, 3).map((size) => (
                <button
                  key={size}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedSize(size);
                  }}
                  className={`text-xs px-2 py-1 border rounded transition-colors ${
                    selectedSize === size
                      ? 'border-accent bg-accent text-white'
                      : 'border-gray-300 hover:border-accent'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="flex items-center space-x-2 mt-3">
            {product.colors.slice(0, 3).map((color, index) => (
              <div
                key={index}
                className="w-5 h-5 rounded-full border-2 border-gray-300"
                style={{ backgroundColor: color.toLowerCase() }}
                title={color}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
