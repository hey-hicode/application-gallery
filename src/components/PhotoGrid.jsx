import React from 'react';
import PhotoCard from './PhotoCard';

const PhotoGrid = ({ photos, favorites, onToggleFavorite }) => {
    if (photos.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-32 px-4">
                <div className="w-20 h-20 rounded-3xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-6 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <h3 className="text-slate-800 font-bold text-2xl mb-2">No results found</h3>
                <p className="text-slate-400 text-sm">Try a different photographer name</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 px-6 max-w-[1600px] mx-auto pb-16">
            {photos.map((photo, index) => (
                <PhotoCard
                    key={photo.id}
                    photo={photo}
                    index={index}
                    isFavorite={favorites.includes(photo.id)}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </div>
    );
};

export default PhotoGrid;
