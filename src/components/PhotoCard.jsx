import React, { useState } from 'react';

const PhotoCard = ({ photo, isFavorite, onToggleFavorite, index }) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <div
            className="group card-enter"
            style={{ animationDelay: `${index * 50}ms` }}
        >
            {/* Full-bleed image card */}
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] border border-white/10 hover:border-blue-400/40 hover:shadow-2xl hover:shadow-blue-200/40 hover:-translate-y-1 transition-all duration-500 cursor-pointer">

                {/* Shimmer placeholder */}
                {!loaded && <div className="absolute inset-0 shimmer-dark" />}

                {/* Full image */}
                <img
                    src={photo.download_url}
                    alt={`Photo by ${photo.author}`}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                />

                {/* Persistent bottom gradient for text readability */}
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 to-transparent" />

                {/* Blue top line on hover */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Favorite Button */}
                <button
                    onClick={(e) => { e.stopPropagation(); onToggleFavorite(photo.id); }}
                    className={`absolute top-3 right-3 p-2.5 rounded-xl backdrop-blur-md border transition-all duration-200 transform hover:scale-110 active:scale-90 ${isFavorite
                            ? 'bg-rose-500/90 border-rose-400/50 text-white shadow-lg shadow-rose-500/30'
                            : 'bg-black/30 border-white/15 text-white/70 hover:border-rose-400/60 hover:text-rose-400'
                        }`}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill={isFavorite ? "currentColor" : "none"}
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </button>

                {/* Author name — absolute over the image */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-blue-300/80 text-xs font-semibold uppercase tracking-widest mb-0.5">Photographer</p>
                    <h3 className="text-white font-bold text-sm leading-tight line-clamp-1">{photo.author}</h3>
                </div>
            </div>
        </div>
    );
};

export default PhotoCard;
