'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Camera, Heart, Sparkles, Download, Share2, Image as ImageIcon, Filter, Timer, X, Upload, Trash2, Settings, User } from 'lucide-react';
import Link from 'next/link';

import { usePhotos, Photo } from '@/context/PhotoContext';

// Types
type FilterType = {
    id: string;
    name: string;
    css: string;
};

// Removed duplicate Photo type definition as it is imported from context

type Sticker = {
    id: string;
    emoji: string;
    x: number;
    y: number;
    rotation: number;
    scale: number;
};

// Filters
const FILTERS: FilterType[] = [
    { id: 'none', name: 'Original', css: '' },
    { id: 'vintage', name: 'Vintage Blush', css: 'sepia(0.3) saturate(1.2) hue-rotate(-10deg)' },
    { id: 'golden', name: 'Golden Hour', css: 'brightness(1.1) saturate(1.4) contrast(1.1)' },
    { id: 'bw', name: 'Soft B&W', css: 'grayscale(1) contrast(1.2)' },
    { id: 'dreamy', name: 'Dreamy Mist', css: 'opacity(0.85) contrast(0.9) brightness(1.05)' },
];

const STICKER_OPTIONS = ['❤️', '💕', '✨', '💖', '🌹', '💑', '🎀', '⭐'];

const RomanticPhotobooth = () => {
    const [currentView, setCurrentView] = useState<'capture' | 'gallery' | 'customize'>('capture');
    const { photos, addPhoto, deletePhoto } = usePhotos(); // Use global state
    const [selectedFilter, setSelectedFilter] = useState<string>('vintage');
    const [timer, setTimer] = useState<number>(0);
    const [countdown, setCountdown] = useState<number | null>(null);
    const [isCapturing, setIsCapturing] = useState(false);
    const [stickers, setStickers] = useState<Sticker[]>([]);
    const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
    const [cameraReady, setCameraReady] = useState(false);
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [draggedSticker, setDraggedSticker] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const initCamera = async () => {
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { facingMode: 'user', width: 1280, height: 720 }
                });
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    setCameraReady(true);
                }
            } catch (err) {
                console.error('Camera access denied');
            }
        };

        if (currentView === 'capture') {
            initCamera();
        }

        return () => {
            if (videoRef.current?.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, [currentView]);

    useEffect(() => {
        if (countdown === null) return;
        if (countdown === 0) {
            capturePhoto();
            setCountdown(null);
            return;
        }
        const timeoutId = setTimeout(() => setCountdown(countdown - 1), 1000);
        return () => clearTimeout(timeoutId);
    }, [countdown]);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => setUploadedImage(event.target?.result as string);
            reader.readAsDataURL(file);
        }
    };

    const capturePhoto = () => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        setIsCapturing(true);

        const source = uploadedImage ? new Image() : videoRef.current;

        if (uploadedImage && source instanceof HTMLImageElement) {
            source.src = uploadedImage;
            source.onload = () => {
                canvas.width = source.width;
                canvas.height = source.height;
                ctx.drawImage(source, 0, 0);
                applyFilterAndSave(canvas);
            };
        } else if (source instanceof HTMLVideoElement) {
            canvas.width = source.videoWidth;
            canvas.height = source.videoHeight;
            ctx.drawImage(source, 0, 0);
            applyFilterAndSave(canvas);
        }
    };

    const applyFilterAndSave = (canvas: HTMLCanvasElement) => {
        const dataUrl = canvas.toDataURL('image/png');
        const newPhoto: Photo = {
            id: Date.now().toString(),
            dataUrl,
            filter: selectedFilter,
            timestamp: Date.now(),
            caption: 'Our Moment',
            isFavorite: false,
        };
        addPhoto(newPhoto); // Use context function
        setTimeout(() => setIsCapturing(false), 500);
    };

    const startCountdown = () => {
        if (timer > 0) {
            setCountdown(timer);
        } else {
            capturePhoto();
        }
    };

    const addSticker = (emoji: string) => {
        const newSticker: Sticker = {
            id: Date.now().toString(),
            emoji,
            x: 50,
            y: 50,
            rotation: Math.random() * 30 - 15,
            scale: 1,
        };
        setStickers(prev => [...prev, newSticker]);
    };

    // deletePhoto is now from context  };

    const downloadPhoto = (photo: Photo) => {
        const link = document.createElement('a');
        link.download = `romantic-moment-${photo.id}.png`;
        link.href = photo.dataUrl;
        link.click();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 relative overflow-hidden">
            {/* Floating hearts */}
            <div className="fixed inset-0 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute animate-float opacity-10"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${15 + Math.random() * 10}s`,
                        }}
                    >
                        <Heart className="text-pink-400" size={30 + Math.random() * 40} fill="currentColor" />
                    </div>
                ))}
            </div>

            <header className="relative z-20 bg-white/70 backdrop-blur-md border-b border-pink-100 px-6 py-4 shadow-sm">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-500 rounded-lg flex items-center justify-center shadow-lg animate-pulse">
                            <Heart className="text-white" fill="currentColor" size={24} />
                        </div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                            Romantic Booth
                        </h1>
                    </div>

                    <nav className="flex items-center gap-6">
                        <button
                            onClick={() => setCurrentView('capture')}
                            className={`text-sm font-medium transition-all ${currentView === 'capture' ? 'text-pink-600 scale-110' : 'text-gray-600 hover:text-pink-500'
                                }`}
                        >
                            <Camera size={20} className="inline mr-1" />
                            Capture
                        </button>
                        <Link
                            href="/gallery"
                            className="text-sm font-medium text-gray-600 hover:text-pink-500 transition-all hover:scale-110"
                        >
                            <ImageIcon size={20} className="inline mr-1" />
                            Gallery
                        </Link>
                        <button
                            onClick={() => setCurrentView('customize')}
                            className={`text-sm font-medium transition-all ${currentView === 'customize' ? 'text-pink-600 scale-110' : 'text-gray-600 hover:text-pink-500'
                                }`}
                        >
                            <Sparkles size={20} className="inline mr-1" />
                            Customize
                        </button>
                    </nav>

                    <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-full bg-white border border-pink-100 flex items-center justify-center hover:bg-pink-50 transition-all hover:scale-110">
                            <Settings size={18} className="text-pink-600" />
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-6 py-8">
                {currentView === 'capture' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="text-center space-y-2 animate-fade-in">
                                <h2 className="text-3xl font-bold text-gray-800">Capture Your Love</h2>
                                <p className="text-xl italic text-pink-600">Ready for a romantic moment?</p>
                            </div>

                            <div className="relative group">
                                <div className="bg-white p-4 pb-16 rounded-lg shadow-2xl transform transition-all hover:scale-[1.02] animate-slide-up">
                                    <div className="relative aspect-video bg-black rounded-lg overflow-hidden">
                                        {!uploadedImage && (
                                            <button
                                                onClick={() => fileInputRef.current?.click()}
                                                className="absolute top-4 left-4 z-10 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-pink-600 hover:bg-white transition-all hover:scale-105 shadow-lg"
                                            >
                                                <Upload size={16} className="inline mr-2" />
                                                Upload
                                            </button>
                                        )}
                                        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />

                                        {uploadedImage ? (
                                            <img
                                                src={uploadedImage}
                                                alt="Uploaded"
                                                className="w-full h-full object-cover"
                                                style={{ filter: FILTERS.find(f => f.id === selectedFilter)?.css }}
                                            />
                                        ) : (
                                            <video
                                                ref={videoRef}
                                                autoPlay
                                                playsInline
                                                muted
                                                className="w-full h-full object-cover"
                                                style={{ filter: FILTERS.find(f => f.id === selectedFilter)?.css }}
                                            />
                                        )}

                                        {stickers.map(sticker => (
                                            <div
                                                key={sticker.id}
                                                className="absolute cursor-move text-4xl animate-bounce"
                                                style={{
                                                    left: `${sticker.x}%`,
                                                    top: `${sticker.y}%`,
                                                    transform: `rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
                                                    animationDuration: '2s',
                                                }}
                                            >
                                                {sticker.emoji}
                                            </div>
                                        ))}

                                        <Sparkles className="absolute top-4 left-4 text-white/50 animate-pulse" size={20} />
                                        <Sparkles className="absolute bottom-12 right-12 text-white/40 animate-pulse" size={24} style={{ animationDelay: '1s' }} />

                                        {cameraReady && !uploadedImage && (
                                            <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full">
                                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                                <span className="text-white text-xs font-bold uppercase tracking-wider">Live</span>
                                            </div>
                                        )}

                                        {countdown !== null && (
                                            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
                                                <div className="text-white text-9xl font-bold animate-bounce">
                                                    {countdown}
                                                </div>
                                            </div>
                                        )}

                                        {isCapturing && (
                                            <div className="absolute inset-0 bg-white animate-flash z-30" />
                                        )}
                                    </div>

                                    <div className="mt-4 flex justify-between items-center px-2">
                                        <p className="text-2xl italic text-gray-700">Our Moment</p>
                                        <p className="text-sm text-gray-400 italic">{new Date().toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
                                    <button
                                        onClick={() => setTimer(timer === 5 ? 0 : 5)}
                                        className={`bg-white px-4 py-2 rounded-full shadow-lg border border-pink-100 flex items-center gap-2 transition-all hover:bg-pink-50 hover:scale-105 ${timer === 5 ? 'ring-2 ring-pink-500' : ''
                                            }`}
                                    >
                                        <Timer className="text-pink-600" size={20} />
                                        <span className="text-sm font-bold">{timer || 0}s</span>
                                    </button>
                                    <button className="bg-white px-4 py-2 rounded-full shadow-lg border border-pink-100 flex items-center gap-2 transition-all hover:bg-pink-50 hover:scale-105">
                                        <Filter className="text-pink-600" size={20} />
                                        <span className="text-sm font-bold">{FILTERS.find(f => f.id === selectedFilter)?.name}</span>
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-gray-800">Recent Moments</h3>
                                <Sparkles className="text-pink-600" size={20} />
                            </div>

                            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                                {photos.slice(0, 3).map((photo, idx) => (
                                    <div
                                        key={photo.id}
                                        className="bg-white p-3 rounded-lg shadow-md transition-all hover:shadow-xl hover:scale-105 hover:rotate-0 cursor-pointer animate-slide-in"
                                        style={{
                                            transform: `rotate(${idx % 2 === 0 ? '-2deg' : '2deg'})`,
                                            animationDelay: `${idx * 0.1}s`,
                                        }}
                                        onClick={() => setSelectedPhoto(photo)}
                                    >
                                        <div
                                            className="aspect-square rounded-md bg-cover bg-center mb-3"
                                            style={{ backgroundImage: `url(${photo.dataUrl})` }}
                                        />
                                        <div className="flex justify-between items-center">
                                            <p className="italic text-lg text-gray-600">{photo.caption}</p>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    downloadPhoto(photo);
                                                }}
                                                className="text-pink-400 hover:text-pink-600 transition-colors"
                                            >
                                                <Heart size={20} fill="currentColor" />
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                {photos.length === 0 && (
                                    <div className="text-center py-12 text-gray-400">
                                        <Camera size={48} className="mx-auto mb-4 opacity-50" />
                                        <p>No moments yet!</p>
                                        <p className="text-sm">Start creating memories</p>
                                    </div>
                                )}
                            </div>

                            {photos.length > 0 && (
                                <button
                                    onClick={() => setCurrentView('gallery')}
                                    className="w-full py-3 border-2 border-dashed border-pink-300 rounded-xl text-pink-600 font-bold hover:bg-pink-50 transition-all flex items-center justify-center gap-2"
                                >
                                    <Download size={20} />
                                    View All
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {currentView === 'gallery' && (
                    <div className="space-y-8 animate-fade-in">
                        <div className="text-center">
                            <h2 className="text-4xl italic text-pink-600 mb-2">Our Love Story</h2>
                            <div className="h-1 w-16 bg-pink-300 rounded-full mx-auto" />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {photos.map((photo, idx) => (
                                <div
                                    key={photo.id}
                                    className="relative animate-scale-in"
                                    style={{ animationDelay: `${idx * 0.05}s` }}
                                >
                                    <div
                                        className="bg-white p-3 shadow-xl rounded-sm transition-all hover:scale-105 hover:rotate-0 hover:z-50 cursor-pointer"
                                        style={{ transform: `rotate(${(idx % 3 - 1) * 3}deg)` }}
                                        onClick={() => setSelectedPhoto(photo)}
                                    >
                                        <div
                                            className="aspect-[3/4] bg-cover bg-center"
                                            style={{ backgroundImage: `url(${photo.dataUrl})` }}
                                        />
                                        <div className="pt-4 pb-2 text-center">
                                            <p className="italic text-xl text-gray-700">{photo.caption}</p>
                                        </div>

                                        <div className="absolute inset-0 bg-pink-600/20 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity rounded-sm flex items-center justify-center gap-4">
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    downloadPhoto(photo);
                                                }}
                                                className="w-12 h-12 rounded-full bg-white text-pink-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                            >
                                                <Download size={20} />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    deletePhoto(photo.id);
                                                }}
                                                className="w-12 h-12 rounded-full bg-white text-pink-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                                            >
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {photos.length === 0 && (
                            <div className="text-center py-20">
                                <ImageIcon size={64} className="mx-auto mb-4 text-gray-300" />
                                <p className="text-xl text-gray-400 mb-4">No photos yet</p>
                                <button
                                    onClick={() => setCurrentView('capture')}
                                    className="px-8 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg"
                                >
                                    Start Capturing
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {currentView === 'customize' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <Sparkles className="text-pink-600" size={24} />
                                Romantic Filters
                            </h2>

                            <div className="grid grid-cols-2 gap-4">
                                {FILTERS.map((filter) => (
                                    <button
                                        key={filter.id}
                                        onClick={() => setSelectedFilter(filter.id)}
                                        className={`group transition-all rounded-xl ${selectedFilter === filter.id ? 'ring-4 ring-pink-500 scale-105' : ''
                                            }`}
                                    >
                                        <div className="aspect-square rounded-xl overflow-hidden mb-2 border-2 border-transparent hover:border-pink-300 transition-all">
                                            <div
                                                className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200 transition-transform group-hover:scale-110"
                                                style={{ filter: filter.css }}
                                            />
                                        </div>
                                        <span className={`text-sm font-semibold ${selectedFilter === filter.id ? 'text-pink-600' : 'text-gray-600'}`}>
                                            {filter.name}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                                <Heart className="text-pink-600" size={24} fill="currentColor" />
                                Love Stickers
                            </h2>

                            <div className="grid grid-cols-4 gap-3">
                                {STICKER_OPTIONS.map((emoji, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => addSticker(emoji)}
                                        className="aspect-square flex items-center justify-center bg-white rounded-lg shadow-sm hover:shadow-md transition-all hover:scale-110 text-4xl cursor-pointer active:scale-95"
                                    >
                                        {emoji}
                                    </button>
                                ))}
                            </div>

                            <p className="text-xs text-center text-gray-400 italic">
                                Click to add stickers to your photo
                            </p>

                            {stickers.length > 0 && (
                                <button
                                    onClick={() => setStickers([])}
                                    className="w-full py-3 bg-pink-100 text-pink-600 rounded-lg font-medium hover:bg-pink-200 transition-colors"
                                >
                                    Clear Stickers ({stickers.length})
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </main>

            {currentView === 'capture' && (
                <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-30 animate-float">
                    <button
                        onClick={startCountdown}
                        disabled={!cameraReady && !uploadedImage}
                        className="relative w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Heart className="absolute inset-0 m-auto" fill="currentColor" size={48} />
                        <div className="absolute inset-0 rounded-full border-4 border-pink-400 animate-ping opacity-30" />
                    </button>
                    <div className="mt-4 bg-white/80 backdrop-blur px-6 py-2 rounded-full shadow-lg border border-pink-100 text-center">
                        <span className="text-pink-600 font-bold tracking-wider text-sm uppercase">Capture Love</span>
                    </div>
                </div>
            )}

            {selectedPhoto && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-white rounded-xl max-w-2xl w-full p-6 relative animate-scale-in">
                        <button
                            onClick={() => setSelectedPhoto(null)}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center hover:bg-pink-200 transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <img
                            src={selectedPhoto.dataUrl}
                            alt="Selected"
                            className="w-full rounded-lg mb-4"
                        />

                        <div className="flex gap-4">
                            <button
                                onClick={() => downloadPhoto(selectedPhoto)}
                                className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg"
                            >
                                <Download size={20} />
                                Download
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

            <canvas ref={canvasRef} className="hidden" />

            <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes flash {
          0% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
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
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-float { animation: float 20s ease-in-out infinite; }
        .animate-flash { animation: flash 0.5s ease-out; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-slide-up { animation: slide-up 0.6s ease-out; }
        .animate-slide-in { animation: slide-in 0.4s ease-out; }
        .animate-scale-in { animation: scale-in 0.4s ease-out; }
      `}</style>
        </div>
    );
};

export default RomanticPhotobooth;
