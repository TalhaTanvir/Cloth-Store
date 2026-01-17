import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiX, FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { closeCart } from '../store/uiSlice';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../store/cartSlice';

const Cart = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector(state => state.ui.isOpen);
  const cartItems = useSelector(state => state.cart.items);
  const totalAmount = useSelector(state => state.cart.totalAmount);

  const handleClose = () => {
    dispatch(closeCart());
  };

  const handleRemove = (id, size) => {
    dispatch(removeFromCart({ id, size }));
  };

  const handleIncrease = (id, size) => {
    dispatch(increaseQuantity({ id, size }));
  };

  const handleDecrease = (id, size) => {
    dispatch(decreaseQuantity({ id, size }));
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={handleClose}
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-2xl font-heading font-semibold">Shopping Cart</h2>
            <button
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Close cart"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="text-gray-300 mb-4">
                  <FiTrash2 className="w-16 h-16 mx-auto" />
                </div>
                <p className="text-gray-500 text-lg">Your cart is empty</p>
                <p className="text-gray-400 text-sm mt-2">Add some items to get started</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex space-x-4 border-b border-gray-100 pb-6">
                    {/* Product Image */}
                    <div className="w-24 h-24 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500">Size: {item.size}</p>
                        </div>
                        <button
                          onClick={() => handleRemove(item.id, item.size)}
                          className="text-gray-400 hover:text-red-500 transition-colors"
                          aria-label="Remove item"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        {/* Quantity Controls */}
                        <div className="flex items-center space-x-3 border border-gray-200 rounded-lg">
                          <button
                            onClick={() => handleDecrease(item.id, item.size)}
                            className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <FiMinus className="w-4 h-4" />
                          </button>
                          <span className="font-medium">{item.quantity}</span>
                          <button
                            onClick={() => handleIncrease(item.id, item.size)}
                            className="px-3 py-1 hover:bg-gray-100 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <FiPlus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="font-semibold text-gray-900">
                          ${item.totalPrice.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 p-6 space-y-4">
              {/* Subtotal */}
              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold">Subtotal:</span>
                <span className="font-bold">${totalAmount.toFixed(2)}</span>
              </div>

              {/* Checkout Button */}
              <button className="w-full btn-primary py-4 text-lg">
                Proceed to Checkout
              </button>

              {/* Continue Shopping */}
              <button
                onClick={handleClose}
                className="w-full btn-secondary py-3"
              >
                Continue Shopping
              </button>

              <p className="text-xs text-gray-500 text-center">
                Shipping & taxes calculated at checkout
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
