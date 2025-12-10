import React from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartSidebar: React.FC = () => {
    const { cartItems, cartCount, cartTotal, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, clearCart } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                onClick={() => setIsCartOpen(false)}
            />

            {/* Sidebar */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-stone-900 border-l border-stone-800 z-50 flex flex-col shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-stone-800">
                    <div className="flex items-center gap-2">
                        <ShoppingBag className="text-amber-400" size={24} />
                        <h2 className="text-xl font-bold text-white">Your Cart</h2>
                        <span className="bg-amber-500 text-stone-900 text-xs font-bold px-2 py-0.5 rounded-full">{cartCount}</span>
                    </div>
                    <button
                        onClick={() => setIsCartOpen(false)}
                        className="p-2 hover:bg-stone-800 rounded-full transition-colors text-stone-400 hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cartItems.length === 0 ? (
                        <div className="text-center py-12">
                            <ShoppingBag className="mx-auto text-stone-600 mb-4" size={48} />
                            <p className="text-stone-400">Your cart is empty</p>
                            <p className="text-stone-500 text-sm mt-1">Click on any product to add it!</p>
                        </div>
                    ) : (
                        cartItems.map(item => (
                            <div key={item.id} className="flex gap-4 bg-stone-800/50 rounded-xl p-3 border border-stone-700/50">
                                <img
                                    src={item.imageUrl}
                                    alt={item.name}
                                    className="w-20 h-20 object-cover rounded-lg"
                                />
                                <div className="flex-1">
                                    <h3 className="text-white font-medium text-sm">{item.name}</h3>
                                    <p className="text-stone-500 text-xs">{item.brand}</p>
                                    <p className="text-amber-400 font-bold mt-1">${item.price.toFixed(2)}</p>
                                </div>
                                <div className="flex flex-col items-end justify-between">
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-stone-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                    <div className="flex items-center gap-2 bg-stone-700 rounded-full">
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                            className="p-1.5 hover:bg-stone-600 rounded-full transition-colors text-white"
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="text-white font-medium text-sm w-6 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1.5 hover:bg-stone-600 rounded-full transition-colors text-white"
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="border-t border-stone-800 p-4 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-stone-400">Subtotal</span>
                            <span className="text-white font-bold text-xl">${cartTotal.toFixed(2)}</span>
                        </div>
                        <button className="w-full bg-amber-500 text-stone-900 font-bold py-3 rounded-full hover:bg-amber-400 transition-colors uppercase tracking-wide">
                            Checkout
                        </button>
                        <button
                            onClick={clearCart}
                            className="w-full text-stone-400 text-sm hover:text-red-400 transition-colors"
                        >
                            Clear Cart
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartSidebar;
