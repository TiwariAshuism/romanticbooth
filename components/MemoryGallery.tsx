'use client';

import React, { useState } from 'react';
import { ArrowLeft, Settings, Heart, Download, Share2, Calendar, Trash2 } from 'lucide-react';
import Link from 'next/link';

import { usePhotos, Photo } from '@/context/PhotoContext';

const MemoryGallery = () => {
    const { photos, toggleFavorite, deletePhoto } = usePhotos(); // Use global state
    const [selectedTab, setSelectedTab] = useState<'all' | 'favorites'>('all');
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

    const filteredPhotos = photos.filter(photo => {
        if (selectedTab === 'favorites') return photo.isFavorite;
        return true;
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 relative overflow-hidden">
            {/* Floating hearts background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {[...Array(6)].map((_, i) => (
                    <Heart
                        key={i}
                        className="absolute text-pink-200 opacity-10 animate-float"
                        fill="currentColor"
                        size={Math.random() * 60 + 30}
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${Math.random() * 10 + 20}s`,
                        }}
                    />
                ))}
            </div>

            {/* Header */}
            <header className="relative z-20 px-6 md:px-20 py-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center justify-center rounded-full h-12 w-12 bg-white shadow-sm border border-pink-100 text-pink-600 hover:bg-pink-50 transition-all hover:scale-110">
                            <ArrowLeft size={20} />
                        </Link>
                        <div className="hidden md:block">
                            <p className="text-xs uppercase tracking-widest font-bold text-pink-400">Capture Mode</p>
                            <p className="text-sm font-bold text-gray-800">Back to Booth</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center">
                        <h1 className="text-4xl md:text-5xl italic text-pink-600 drop-shadow-sm animate-fade-in">Our Love Story</h1>
                        <div className="h-1 w-12 bg-pink-300 rounded-full mt-1 animate-expand" />
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center justify-center rounded-full h-10 w-10 bg-white shadow-sm border border-pink-100 hover:bg-pink-50 transition-all hover:scale-110">
                            <Settings size={18} className="text-pink-600" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="relative z-10 px-6 md:px-20 py-10">
                {/* Filter Tabs */}
                <div className="flex justify-center mb-12 animate-slide-up">
                    <div className="flex bg-white/50 backdrop-blur-sm p-1.5 rounded-full border border-white/20 shadow-sm gap-2">
                        <button
                            onClick={() => setSelectedTab('all')}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${selectedTab === 'all'
                                ? 'bg-pink-600 text-white shadow-md scale-105'
                                : 'text-gray-600 hover:bg-white/50'
                                }`}
                        >
                            All Photos
                        </button>
                        <button
                            onClick={() => setSelectedTab('favorites')}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${selectedTab === 'favorites'
                                ? 'bg-pink-600 text-white shadow-md scale-105'
                                : 'text-gray-600 hover:bg-white/50'
                                }`}
                        >
                            Favorites
                        </button>
                    </div>
                </div>

                {/* Photo Grid */}
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12 items-start">
                    {filteredPhotos.map((photo, idx) => (
                        <div
                            key={photo.id}
                            className="relative animate-scale-in"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            <div
                                className="photo-strip bg-white p-3 shadow-xl rounded-sm relative group cursor-pointer transition-all duration-300"
                                style={{ transform: `rotate(${Math.sin(idx) * 3}deg)` }}
                                onClick={() => setSelectedPhoto(photo)}
                            >
                                {/* Photo */}
                                <div className="aspect-[3/4] bg-cover bg-center bg-gray-200"
                                    style={{ backgroundImage: `url(${photo.dataUrl})` }}
                                />

                                {/* Caption */}
                                <div className="pt-4 pb-2 text-center">
                                    <p className="italic text-xl text-gray-700">{photo.caption}</p>
                                    <p className="text-xs text-gray-400">{new Date(photo.timestamp).toLocaleDateString()}</p>
                                </div>

                                {/* Hover Overlay */}
                                <div className="strip-overlay absolute inset-0 bg-pink-600/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity rounded-sm flex items-center justify-center gap-4">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            // Download logic
                                        }}
                                        className="w-12 h-12 rounded-full bg-white text-pink-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                    >
                                        <Download size={20} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleFavorite(photo.id);
                                        }}
                                        className="w-12 h-12 rounded-full bg-white text-pink-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                    >
                                        <Heart size={20} fill={photo.isFavorite ? 'currentColor' : 'none'} />
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            deletePhoto(photo.id);
                                        }}
                                        className="w-12 h-12 rounded-full bg-white text-red-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredPhotos.length === 0 && (
                    <div className="text-center py-20 animate-fade-in">
                        <Heart size={64} className="mx-auto mb-4 text-pink-300" />
                        <p className="text-xl text-gray-400 mb-2">No memories yet</p>
                        <p className="text-sm text-gray-400">Start capturing moments!</p>
                    </div>
                )}
            </main>

            {/* Modal for selected photo */}
            {selectedPhoto && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white rounded-xl max-w-md w-full p-6 relative animate-scale-in">
                        <button
                            onClick={() => setSelectedPhoto(null)}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center hover:bg-pink-200 transition-colors"
                        >
                            ×
                        </button>

                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedPhoto.caption}</h3>
                        <p className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                            <Calendar size={16} />
                            {new Date(selectedPhoto.timestamp).toLocaleDateString()}
                        </p>

                        <div className="space-y-3 mb-6">
                            <img
                                src={selectedPhoto.dataUrl}
                                alt={selectedPhoto.caption}
                                className="w-full rounded-lg"
                            />
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => toggleFavorite(selectedPhoto.id)}
                                className="flex-1 py-3 bg-pink-100 text-pink-600 rounded-full font-bold hover:bg-pink-200 transition-colors flex items-center justify-center gap-2"
                            >
                                <Heart size={20} fill={selectedPhoto.isFavorite ? 'currentColor' : 'none'} />
                                {selectedPhoto.isFavorite ? 'Unfavorite' : 'Favorite'}
                            </button>
                            <button
                                onClick={() => {
                                    deletePhoto(selectedPhoto.id);
                                    setSelectedPhoto(null);
                                }}
                                className="flex-1 py-3 bg-red-100 text-red-600 rounded-full font-bold hover:bg-red-200 transition-colors flex items-center justify-center gap-2"
                            >
                                <Trash2 size={20} />
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="relative z-10 p-10 flex justify-center items-center opacity-40">
                <div className="flex items-center gap-2 grayscale">
                    <div className="w-5 h-5 bg-pink-400 rounded-full" />
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-600">Memory Gallery Photobooth v2.0</p>
                </div>
            </footer>

            <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes expand {
          from { width: 0; }
          to { width: 3rem; }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 25s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.6s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-scale-in { animation: scale-in 0.4s ease-out; }
        .animate-expand { animation: expand 0.8s ease-out; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
        .photo-strip:hover {
          transform: scale(1.05) rotate(0deg) !important;
          z-index: 50;
        }
      `}</style>
        </div>
    );
};

export default MemoryGallery;
