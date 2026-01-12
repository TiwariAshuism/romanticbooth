'use client';

import React, { useState } from 'react';
import { ArrowLeft, Heart, Sparkles, Truck, CreditCard, ShieldCheck, Download, Plus, Minus } from 'lucide-react';
import Link from 'next/link';

type PrintStyle = 'glossy' | 'matte' | 'textured';

const PrintCheckout = () => {
    const [printStyle, setPrintStyle] = useState<PrintStyle>('glossy');
    const [quantity, setQuantity] = useState(1);
    const [formData, setFormData] = useState({
        fullName: '',
        address: '',
        city: '',
        postcode: '',
        cardNumber: '',
        expiry: '',
        cvv: '',
    });

    const pricePerBundle = 24.99;
    const totalPrice = pricePerBundle * quantity;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleQuantityChange = (delta: number) => {
        const newQuantity = quantity + delta;
        if (newQuantity >= 1 && newQuantity <= 10) {
            setQuantity(newQuantity);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-100 relative overflow-hidden">
            {/* Floating bokeh effects */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full bg-gradient-to-br from-purple-300 to-pink-300 blur-3xl animate-float"
                        style={{
                            width: `${100 + Math.random() * 200}px`,
                            height: `${100 + Math.random() * 200}px`,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${20 + Math.random() * 10}s`,
                        }}
                    />
                ))}
            </div>

            {/* Header */}
            <header className="relative z-20 sticky top-0 bg-white/80 backdrop-blur-md border-b border-purple-100 px-6 lg:px-20 py-4 shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3 text-purple-600">
                        <div className="size-8">
                            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path d="M42.4379 44C42.4379 44 36.0744 33.9038 41.1692 24C46.8624 12.9336 42.2078 4 42.2078 4L7.01134 4C7.01134 4 11.6577 12.932 5.96912 23.9969C0.876273 33.9029 7.27094 44 7.27094 44L42.4379 44Z" />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold">Print Your Memories</h1>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-sm font-medium text-gray-600 hover:text-purple-600 transition-colors flex items-center gap-2">
                            <ArrowLeft size={16} />
                            Back to Editor
                        </Link>
                        <button className="flex items-center justify-center rounded-full size-10 bg-purple-100 text-purple-600 hover:bg-purple-200 transition-all hover:scale-110">
                            <Heart size={18} fill="currentColor" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-20 py-10">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left: Bundle Preview */}
                    <div className="flex-1 space-y-8">
                        <div className="sticky top-28">
                            <div className="relative group">
                                {/* Handwritten note */}
                                <div className="absolute -top-8 -left-4 transform -rotate-12 z-20 animate-bounce-slow">
                                    <p className="italic text-purple-600 text-xl">Hand-packed with love</p>
                                    <div className="text-4xl transform translate-x-12 -translate-y-2 rotate-45">↗</div>
                                </div>

                                {/* Product mockup */}
                                <div className="relative aspect-[4/5] w-full max-w-[480px] mx-auto">
                                    {/* Envelope */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-purple-100 rounded-xl shadow-2xl flex items-center justify-center overflow-hidden border border-white/50 animate-scale-in">
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
                                        {/* Wax seal */}
                                        <div className="relative z-10 size-16 bg-purple-600 rounded-full shadow-lg flex items-center justify-center border-4 border-purple-300 animate-float">
                                            <Heart className="text-white" size={30} fill="currentColor" />
                                        </div>
                                    </div>

                                    {/* Photo strips */}
                                    <div
                                        className="absolute -top-6 -right-8 w-40 h-64 bg-white p-2 rounded shadow-2xl rotate-12 transition-transform hover:rotate-6 border border-gray-100 animate-slide-in"
                                        style={{ animationDelay: '0.2s' }}
                                    >
                                        <div className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200" />
                                    </div>
                                    <div
                                        className="absolute top-12 -left-10 w-40 h-64 bg-white p-2 rounded shadow-2xl -rotate-6 transition-transform hover:rotate-0 border border-gray-100 animate-slide-in"
                                        style={{ animationDelay: '0.3s' }}
                                    >
                                        <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200" />
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="mt-12 text-center lg:text-left animate-fade-in" style={{ animationDelay: '0.4s' }}>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Romantic Bundle</h3>
                                    <p className="text-gray-500">
                                        Includes 12 high-quality photo strips, a custom-sealed envelope, and a set of mini wooden clips.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Checkout Form */}
                    <div className="flex-1">
                        <div className="bg-white/90 backdrop-blur-md p-8 rounded-xl shadow-lg border border-purple-100">
                            {/* Print Style */}
                            <div className="mb-8 animate-slide-up">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Sparkles className="text-purple-600" size={20} />
                                    Print Style
                                </h2>
                                <div className="flex h-12 items-center justify-center rounded-full bg-purple-50 p-1">
                                    {(['glossy', 'matte', 'textured'] as PrintStyle[]).map((style) => (
                                        <label
                                            key={style}
                                            className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-full px-2 text-sm font-medium transition-all ${printStyle === style
                                                    ? 'bg-white shadow-md text-purple-600 scale-105'
                                                    : 'text-gray-600 hover:text-purple-600'
                                                }`}
                                        >
                                            <span className="capitalize">{style}</span>
                                            <input
                                                type="radio"
                                                name="print-style"
                                                value={style}
                                                checked={printStyle === style}
                                                onChange={(e) => setPrintStyle(e.target.value as PrintStyle)}
                                                className="hidden"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Quantity */}
                            <div className="mb-8 flex items-center justify-between bg-purple-50 p-4 rounded-xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">Quantity</h2>
                                    <p className="text-sm text-gray-500">Perfect for sharing with friends</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => handleQuantityChange(-1)}
                                        className="size-10 flex items-center justify-center bg-white rounded-full text-purple-600 shadow-sm hover:scale-110 transition-transform active:scale-95"
                                    >
                                        <Minus size={20} />
                                    </button>
                                    <span className="text-xl font-bold w-8 text-center">{quantity}</span>
                                    <button
                                        onClick={() => handleQuantityChange(1)}
                                        className="size-10 flex items-center justify-center bg-purple-600 rounded-full text-white shadow-md hover:scale-110 transition-transform active:scale-95"
                                    >
                                        <Plus size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Shipping Info */}
                            <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <Truck className="text-purple-600" size={20} />
                                    Shipping Details
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="col-span-full">
                                        <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleInputChange}
                                            className="w-full h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                                            placeholder="Your beautiful name"
                                        />
                                    </div>
                                    <div className="col-span-full">
                                        <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Shipping Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleInputChange}
                                            className="w-full h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                                            placeholder="Where the magic happens"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            className="w-full h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                                            placeholder="City"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">Postcode</label>
                                        <input
                                            type="text"
                                            name="postcode"
                                            value={formData.postcode}
                                            onChange={handleInputChange}
                                            className="w-full h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                                            placeholder="Zip"
                                        />
                                    </div>
                                </div>

                                {/* Payment */}
                                <div className="pt-4">
                                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                        <ShieldCheck className="text-purple-600" size={20} />
                                        Secure Payment
                                    </h2>
                                    <div className="p-4 border border-dashed border-purple-300 rounded-xl space-y-4">
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                value={formData.cardNumber}
                                                onChange={handleInputChange}
                                                className="w-full h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="Card Number"
                                            />
                                            <CreditCard className="absolute right-4 top-3 text-purple-600" size={20} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                name="expiry"
                                                value={formData.expiry}
                                                onChange={handleInputChange}
                                                className="h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="MM/YY"
                                            />
                                            <input
                                                type="password"
                                                name="cvv"
                                                value={formData.cvv}
                                                onChange={handleInputChange}
                                                className="h-12 px-4 rounded-full bg-purple-50 border-none focus:ring-2 focus:ring-purple-500 outline-none"
                                                placeholder="CVV"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Summary */}
                                <div className="border-t border-purple-100 pt-6 space-y-2">
                                    <div className="flex justify-between text-gray-500">
                                        <span>Memory Bundle x{quantity}</span>
                                        <span>${(pricePerBundle * quantity).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500">
                                        <span>Gift Wrapping</span>
                                        <span className="text-purple-600 font-medium italic">Included!</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-bold pt-2">
                                        <span>Total</span>
                                        <span className="text-purple-600">${totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <button className="w-full h-14 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-lg shadow-purple-500/40 hover:scale-105 active:scale-95 transition-all">
                                    <Heart size={20} fill="currentColor" />
                                    Order My Prints
                                </button>

                                <div className="text-center">
                                    <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                                        Secure Checkout Powered by Love
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Extra note */}
                        <div className="mt-6 flex justify-end px-4 animate-bounce-slow">
                            <p className="italic text-purple-600 text-lg rotate-3">You're going to love them!</p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="relative z-10 mt-20 py-10 border-t border-purple-100 text-center">
                <p className="text-gray-400 text-sm">Carbon-neutral shipping worldwide • Satisfaction guaranteed</p>
            </footer>

            <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-20px) rotate(-10deg); }
          to { opacity: 1; transform: translateX(0) rotate(var(--rotation, 0deg)); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 20s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-slide-in { animation: slide-in 0.6s ease-out; }
        .animate-scale-in { animation: scale-in 0.6s ease-out; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
      `}</style>
        </div>
    );
};

export default PrintCheckout;
