'use client';

import React, { useState } from 'react';
import { X, Share2, Download, Link2, Check, Heart, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePhotos } from '@/context/PhotoContext';
type Template = {
    id: string;
    name: string;
    description: string;
    icon: React.ReactNode;
    gradient: string;
};

const TEMPLATES: Template[] = [
    {
        id: 'love-story',
        name: 'Love Story',
        description: 'Magazine-style layouts & soft pastels',
        icon: <Heart size={24} />,
        gradient: 'from-pink-200 to-purple-200',
    },
    {
        id: 'minimalist',
        name: 'Minimalist Polaroids',
        description: 'Clean white frames with vintage grain',
        icon: <div className="text-2xl">📷</div>,
        gradient: 'from-gray-100 to-gray-200',
    },
    {
        id: 'heart-collage',
        name: 'Heart Collage',
        description: 'Your memories arranged in a heart',
        icon: <Heart size={24} fill="currentColor" />,
        gradient: 'from-red-200 to-pink-200',
    },
    {
        id: 'romantic-borders',
        name: 'Romantic Borders',
        description: 'Elegant floral patterns and linework',
        icon: <Sparkles size={24} />,
        gradient: 'from-purple-200 to-pink-200',
    },
];



const InstagramShareModal = () => {
    const [isOpen, setIsOpen] = useState(true);
    const { photos } = usePhotos(); // Access photos if needed for future dynamic preview
    const [selectedTemplate, setSelectedTemplate] = useState('love-story');
    const [copied, setCopied] = useState(false);
    const router = useRouter();

    const handleCopyLink = () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleClose = () => {
        setIsOpen(false);
        router.push('/');
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
            {/* Background gallery blur */}
            <div className="absolute inset-0 opacity-40 overflow-hidden pointer-events-none">
                <div className="grid grid-cols-4 gap-4 p-8">
                    {[...Array(8)].map((_, i) => (
                        <div
                            key={i}
                            className="aspect-square bg-gradient-to-br from-pink-200 to-purple-200 rounded-xl opacity-50"
                        />
                    ))}
                </div>
            </div>

            {/* Main Modal */}
            <div className="relative bg-white/90 backdrop-blur-xl rounded-xl max-w-5xl w-full flex flex-col overflow-hidden shadow-2xl animate-scale-in border border-pink-100 max-h-[90vh]">
                {/* Header */}
                <div className="px-8 py-4 border-b border-pink-100 bg-white/50 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-8 text-pink-600">
                                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z" />
                                </svg>
                            </div>
                            <h2 className="text-lg font-bold text-gray-800">Romantic Photobooth</h2>
                        </div>
                        <button
                            onClick={handleClose}
                            className="flex size-10 items-center justify-center rounded-full bg-pink-100 text-pink-600 hover:bg-pink-200 transition-all hover:scale-110"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row w-full overflow-hidden">
                    {/* Left: Preview */}
                    <div className="flex-1 p-8 flex flex-col items-center bg-gradient-to-br from-pink-50 to-purple-50 overflow-y-auto">
                        <p className="text-sm font-semibold text-pink-600 mb-4 uppercase tracking-widest animate-pulse">
                            Live Preview
                        </p>

                        {/* Instagram Story Mockup */}
                        <div className="relative w-full max-w-[280px] aspect-[9/16] bg-gradient-to-b from-pink-50 to-purple-100 rounded-xl shadow-2xl overflow-hidden border-8 border-gray-900 animate-float shrink-0">
                            {/* Story Content */}
                            <div className="absolute inset-0 flex flex-col items-center p-6 space-y-4">
                                <h3 className="text-pink-600 font-bold text-xl mt-8 animate-slide-down">Love Story</h3>

                                {/* Photo strips */}
                                <div className="flex flex-col gap-2 w-full">
                                    {[1, 2, 3].map((i) => (
                                        <div
                                            key={i}
                                            className="w-full aspect-[4/3] bg-white p-1 shadow-sm animate-slide-in"
                                            style={{
                                                transform: `rotate(${i % 2 === 0 ? '-2deg' : '2deg'})`,
                                                animationDelay: `${i * 0.2}s`,
                                            }}
                                        >
                                            <div className="w-full h-full bg-gradient-to-br from-pink-200 to-purple-200" />
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto pb-4">
                                    <p className="text-pink-600 text-[10px] font-medium opacity-60">
                                        Made with ❤️ at Photobooth
                                    </p>
                                </div>
                            </div>

                            {/* Floating hearts */}
                            <Heart className="absolute top-8 right-4 text-pink-300 opacity-30 animate-bounce" size={16} fill="currentColor" />
                            <Heart className="absolute bottom-20 left-4 text-pink-300 opacity-30 animate-bounce" size={12} fill="currentColor" style={{ animationDelay: '0.5s' }} />
                        </div>

                        {/* Actions */}
                        <div className="flex gap-4 mt-8 w-full max-w-md shrink-0">
                            <button className="flex-1 flex items-center justify-center gap-2 h-12 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-bold shadow-lg hover:scale-105 transition-all">
                                <Share2 size={20} />
                                Share to Instagram
                            </button>
                        </div>
                    </div>

                    {/* Right: Template Selector */}
                    <div className="flex-[1.2] flex flex-col overflow-hidden bg-white/80 backdrop-blur-sm">
                        <div className="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                            <h2 className="text-2xl font-bold text-gray-800 px-2 pb-4 pt-2 flex items-center gap-2">
                                <Sparkles className="text-pink-600" size={24} />
                                Choose Your Style
                            </h2>

                            {/* Templates List */}
                            <div className="flex flex-col gap-4">
                                {TEMPLATES.map((template, idx) => (
                                    <div
                                        key={template.id}
                                        onClick={() => setSelectedTemplate(template.id)}
                                        className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all animate-slide-in ${selectedTemplate === template.id
                                            ? 'bg-white border-2 border-pink-500 shadow-lg scale-[1.02]'
                                            : 'bg-white/60 border border-transparent hover:border-pink-300 hover:bg-white'
                                            }`}
                                        style={{ animationDelay: `${idx * 0.1}s` }}
                                    >
                                        {/* Template Icon */}
                                        <div
                                            className={`size-20 bg-gradient-to-br ${template.gradient} rounded-lg shrink-0 flex items-center justify-center border ${selectedTemplate === template.id ? 'border-pink-500' : 'border-gray-200'
                                                } overflow-hidden relative shadow-md`}
                                        >
                                            <div className="text-gray-600">{template.icon}</div>
                                            {template.id === 'minimalist' && (
                                                <>
                                                    <div className="absolute w-6 h-8 bg-white shadow-sm border border-pink-100 transform rotate-6" />
                                                    <div className="absolute w-6 h-8 bg-white shadow-sm border border-pink-100 transform -rotate-6" />
                                                </>
                                            )}
                                        </div>

                                        {/* Template Info */}
                                        <div className="flex-1">
                                            {selectedTemplate === template.id && (
                                                <p className="text-pink-600 text-xs font-bold uppercase mb-1 animate-pulse">Active Template</p>
                                            )}
                                            <h4 className="text-gray-800 font-bold text-lg">{template.name}</h4>
                                            <p className="text-gray-500 text-sm">{template.description}</p>
                                        </div>

                                        {/* Check Icon */}
                                        {selectedTemplate === template.id && (
                                            <div className="text-pink-600 animate-scale-in">
                                                <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                                                    <Check size={20} className="font-bold" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-8 py-6 bg-white/60 backdrop-blur-md border-t border-pink-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                        <button className="flex items-center gap-2 px-6 h-12 rounded-full border-2 border-pink-200 text-pink-600 font-bold hover:bg-pink-50 hover:scale-105 transition-all">
                            <Download size={20} />
                            Download for Story
                        </button>
                        <button
                            onClick={handleCopyLink}
                            className={`size-12 rounded-full border-2 flex items-center justify-center transition-all ${copied
                                ? 'border-green-500 text-green-600 bg-green-50 scale-110'
                                : 'border-pink-200 text-pink-600 hover:bg-pink-50 hover:scale-110'
                                }`}
                            title="Copy link"
                        >
                            {copied ? <Check size={20} /> : <Link2 size={20} />}
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <Heart size={16} className="text-pink-400 animate-pulse" fill="currentColor" />
                        <p className="text-xs text-gray-500 italic">
                            &quot;Every love story is beautiful, but ours is my favorite.&quot;
                        </p>
                    </div>
                </div>
            </div>

            <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slide-in {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .animate-slide-in { animation: slide-in 0.4s ease-out; }
        .animate-slide-down { animation: slide-down 0.5s ease-out; }
        .animate-float { animation: float 3s ease-in-out infinite; }
      `}</style>
        </div>
    );
};

export default InstagramShareModal;
