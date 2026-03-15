import React, { useState, useMemo, useCallback, useReducer } from 'react';
import useFetchPhotos from '../hooks/useFetchPhotos';
import { favoritesReducer, initialState } from '../reducers/favoritesReducer';
import SearchBar from './SearchBar';
import PhotoGrid from './PhotoGrid';

const Gallery = () => {
    const { photos, loading, error } = useFetchPhotos();
    const [searchTerm, setSearchTerm] = useState('');
    const [favorites, dispatch] = useReducer(favoritesReducer, initialState);

    const handleToggleFavorite = useCallback((id) => {
        dispatch({ type: 'TOGGLE_FAVORITE', payload: id });
    }, []);

    const handleSearchChange = useCallback((value) => {
        setSearchTerm(value);
    }, []);

    const filteredPhotos = useMemo(() => {
        return photos.filter((photo) =>
            photo.author.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [photos, searchTerm]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#f8faff] flex flex-col items-center justify-center relative overflow-hidden">
                {/* Ambient orbs */}
                <div className="orb-1 absolute w-96 h-96 rounded-full bg-blue-100 blur-3xl top-1/4 left-1/4 opacity-60" />
                <div className="orb-2 absolute w-80 h-80 rounded-full bg-sky-100 blur-3xl bottom-1/4 right-1/4 opacity-60" />
                <div className="relative flex flex-col items-center gap-6">
                    <div className="relative w-16 h-16">
                        <div className="absolute inset-0 rounded-full border-2 border-blue-200" />
                        <div className="absolute inset-0 rounded-full border-2 border-t-blue-500 border-transparent animate-spin" />
                        <div className="absolute inset-2 rounded-full border border-t-sky-400 border-transparent animate-spin" style={{ animationDuration: '0.8s', animationDirection: 'reverse' }} />
                    </div>
                    <div className="text-center">
                        <p className="gradient-text font-bold text-xl mb-1">Curating your gallery</p>
                        <p className="text-slate-400 text-sm">Fetching 30 beautiful photos...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-[#f8faff] flex items-center justify-center p-4">
                <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-lg border border-red-100">
                    <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h2 className="text-slate-800 font-bold text-2xl mb-2">Something went wrong</h2>
                    <p className="text-slate-500 text-sm mb-8">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-600 transition-all duration-200 shadow-md shadow-blue-200 active:scale-95"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    const favoriteCount = favorites.length;

    return (
        <div className="min-h-screen bg-[#f8faff] relative overflow-hidden">
            {/* Soft blue ambient blobs */}
            <div className="orb-1 fixed w-[600px] h-[600px] rounded-full bg-blue-100/70 blur-[120px] top-[-100px] right-[-100px] pointer-events-none" />
            <div className="orb-2 fixed w-[400px] h-[400px] rounded-full bg-sky-100/70 blur-[100px] bottom-[-60px] left-[-60px] pointer-events-none" />

            {/* Navbar */}
            <SearchBar searchTerm={searchTerm} setSearchTerm={handleSearchChange} />

            {/* Hero */}
            <div className="text-center px-6 pt-6 pb-10">

                <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 mb-4 leading-tight">
                    Discover <span className="gradient-text">Beautiful</span><br />Photography
                </h1>
                <p className="text-slate-500 text-base md:text-lg max-w-md mx-auto mb-8">
                    Curated images from the world's most talented photographers, powered by Picsum.
                </p>
                <div className="flex items-center justify-center gap-8">
                    <div className="text-center">
                        <p className="text-blue-600 font-black text-3xl">{filteredPhotos.length}</p>
                        <p className="text-slate-400 text-xs uppercase tracking-widest font-medium">Photos</p>
                    </div>
                    <div className="w-px h-10 bg-slate-200" />
                    <div className="text-center">
                        <p className="text-rose-500 font-black text-3xl">{favoriteCount}</p>
                        <p className="text-slate-400 text-xs uppercase tracking-widest font-medium">Favorites</p>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-blue-100 to-transparent mx-12 mb-8" />

            {/* Grid */}
            <PhotoGrid
                photos={filteredPhotos}
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
            />

            {/* Footer */}
            <div className="text-center py-8 border-t border-slate-100">
                <p className="text-slate-400 text-sm">Powered by <a href="https://picsum.photos" target="_blank" rel="noreferrer" className="text-blue-500 hover:text-blue-600 font-medium transition-colors">Picsum Photos API</a></p>
            </div>
        </div>
    );
};

export default Gallery;
