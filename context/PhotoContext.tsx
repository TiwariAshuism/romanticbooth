'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type Photo = {
    id: string;
    dataUrl: string;
    filter: string;
    timestamp: number;
    caption: string;
    isFavorite: boolean;
};

type PhotoContextType = {
    photos: Photo[];
    addPhoto: (photo: Photo) => void;
    deletePhoto: (id: string) => void;
    toggleFavorite: (id: string) => void;
};

const PhotoContext = createContext<PhotoContextType | undefined>(undefined);

export const PhotoProvider = ({ children }: { children: React.ReactNode }) => {
    const [photos, setPhotos] = useState<Photo[]>([]);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('romantic-photos');
        if (saved) {
            try {
                setPhotos(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse photos', e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('romantic-photos', JSON.stringify(photos));
    }, [photos]);

    const addPhoto = (photo: Photo) => {
        setPhotos((prev) => [photo, ...prev]);
    };

    const deletePhoto = (id: string) => {
        setPhotos((prev) => prev.filter((p) => p.id !== id));
    };

    const toggleFavorite = (id: string) => {
        setPhotos((prev) =>
            prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p))
        );
    };

    return (
        <PhotoContext.Provider value={{ photos, addPhoto, deletePhoto, toggleFavorite }}>
            {children}
        </PhotoContext.Provider>
    );
};

export const usePhotos = () => {
    const context = useContext(PhotoContext);
    if (context === undefined) {
        throw new Error('usePhotos must be used within a PhotoProvider');
    }
    return context;
};
