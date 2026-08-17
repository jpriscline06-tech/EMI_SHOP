'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MagnifyingGlassPlusIcon } from '@heroicons/react/24/outline';

interface ProductGalleryProps {
  images: string[];
  productName: string;
  stockStatus?: string;
}

export default function ProductGallery({ images, productName, stockStatus }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mainImgError, setMainImgError] = useState(false);
  const [thumbImgErrors, setThumbImgErrors] = useState<Record<number, boolean>>({});
  const [lightboxImgErrors, setLightboxImgErrors] = useState<Record<number, boolean>>({});

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);

  const hasMultipleImages = images.length > 1;
  const currentImage = images[selectedIndex] || null;

  // Navigation clavier dans la lightbox
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!lightboxOpen) return;
    switch (e.key) {
      case 'Escape':
        setLightboxOpen(false);
        break;
      case 'ArrowLeft':
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : images.length - 1));
        break;
      case 'ArrowRight':
        setSelectedIndex((prev) => (prev < images.length - 1 ? prev + 1 : 0));
        break;
    }
  }, [lightboxOpen, images.length]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Bloquer le scroll quand la lightbox est ouverte
  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  // Réinitialiser les erreurs d'image quand on change d'index
  const changeImage = (newIndex: number) => {
    setSelectedIndex(newIndex);
    setMainImgError(false);
  };

  // Navigation tactile (swipe)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    const minSwipe = 50;

    if (diff > minSwipe && selectedIndex < images.length - 1) {
      changeImage(selectedIndex + 1);
    } else if (diff < -minSwipe && selectedIndex > 0) {
      changeImage(selectedIndex - 1);
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Faire défiler les miniatures pour montrer la sélection
  useEffect(() => {
    if (!thumbnailsRef.current || !hasMultipleImages) return;
    const thumb = thumbnailsRef.current.children[selectedIndex] as HTMLElement;
    if (thumb) {
      thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [selectedIndex, hasMultipleImages]);

  const goNext = () => changeImage(selectedIndex < images.length - 1 ? selectedIndex + 1 : 0);
  const goPrev = () => changeImage(selectedIndex > 0 ? selectedIndex - 1 : images.length - 1);

  // Afficher un placeholder si aucune image
  if (!images || images.length === 0) {
    return (
      <div className={`aspect-[4/3] rounded-card bg-[rgba(30,81,40,0.04)] overflow-hidden relative ${stockStatus === 'RUPTURE' ? 'opacity-60 grayscale' : ''}`}>
        <div >
          <span >{productName[0]}</span>
        </div>
        {stockStatus === 'RUPTURE' && (
          <div >
            <span >Rupture de stock</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <>
      {/* Image principale */}
      <div
        className={`relative rounded-card bg-[rgba(30,81,40,0.04)] overflow-hidden group cursor-pointer ${stockStatus === 'RUPTURE' ? 'opacity-60 grayscale' : ''}`}
        style={{ aspectRatio: '4/3' }}
        onClick={() => setLightboxOpen(true)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="button"
        tabIndex={0}
        aria-label="Agrandir l'image"
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setLightboxOpen(true); }}
      >
        {currentImage && !mainImgError ? (
          <img
            src={currentImage}
            alt={`${productName} — Image ${selectedIndex + 1}`}
            
            onError={() => setMainImgError(true)}
          />
        ) : (
          <div >
            <span >{productName[0]}</span>
          </div>
        )}

        {/* Bouton zoom */}
        <div >
          <MagnifyingGlassPlusIcon   />
        </div>

        {/* Badge rupture */}
        {stockStatus === 'RUPTURE' && (
          <div >
            <span >Rupture de stock</span>
          </div>
        )}

        {/* Navigation flèches (sur l'image) */}
        {hasMultipleImages && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              
              aria-label="Image précédente"
            >
              <ChevronLeftIcon   />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              
              aria-label="Image suivante"
            >
              <ChevronRightIcon   />
            </button>
          </>
        )}
      </div>

      {/* Miniatures */}
      {hasMultipleImages && (
        <div
          ref={thumbnailsRef}
          
          style={{ scrollbarWidth: 'thin', msOverflowStyle: 'none' }}
        >
          {images.map((img, index) => {
            const hasThumbError = thumbImgErrors[index];
            return (
              <button
                key={index}
                onClick={() => changeImage(index)}
                className={`flex-shrink-0 w-16 h-16 rounded-card overflow-hidden border-2 transition-all duration-150 ${
                  index === selectedIndex
                    ? 'border-primary ring-1 ring-primary/30'
                    : 'border-transparent hover:border-primary-soft opacity-70 hover:opacity-100'
                }`}
                aria-label={`Image ${index + 1}`}
              >
                {!hasThumbError ? (
                  <img
                    src={img}
                    alt={`${productName} miniature ${index + 1}`}
                    
                    onError={() => setThumbImgErrors((prev) => ({ ...prev, [index]: true }))}
                  />
                ) : (
                  <div >
                    <span >{productName[0]}</span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Indicateur (image X / N) */}
      {hasMultipleImages && (
        <div >
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => changeImage(index)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                index === selectedIndex ? 'bg-primary w-3' : 'bg-[rgba(30,81,40,0.2)]'
              }`}
              aria-label={`Image ${index + 1} sur ${images.length}`}
            />
          ))}
        </div>
      )}

      {/* Lightbox (plein écran) */}
      {lightboxOpen && (
        <div
          ref={lightboxRef}
          
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal={true}
        >
          {/* Bouton fermer */}
          <button
            onClick={() => setLightboxOpen(false)}
            
            aria-label="Fermer"
          >
            <XMarkIcon   />
          </button>

          {/* Compteur */}
          <div >
            <span >
              {selectedIndex + 1} / {images.length}
            </span>
          </div>

          {/* Image principale */}
          <div
            
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {currentImage && !lightboxImgErrors[selectedIndex] ? (
              <img
                src={currentImage}
                alt={`${productName} — Image ${selectedIndex + 1}`}
                
                draggable={false}
                onError={() => setLightboxImgErrors((prev) => ({ ...prev, [selectedIndex]: true }))}
              />
            ) : (
              <div >
                <span >{productName[0]}</span>
              </div>
            )}

            {/* Flèches de navigation */}
            {hasMultipleImages && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); goPrev(); }}
                  
                  aria-label="Image précédente"
                >
                  <ChevronLeftIcon   />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); goNext(); }}
                  
                  aria-label="Image suivante"
                >
                  <ChevronRightIcon   />
                </button>
              </>
            )}
          </div>

          {/* Miniatures en bas */}
          {hasMultipleImages && (
            <div >
              {images.map((img, index) => {
                const hasLightboxError = lightboxImgErrors[index];
                return (
                  <button
                    key={index}
                    onClick={(e) => { e.stopPropagation(); changeImage(index); }}
                    className={`flex-shrink-0 w-12 h-12 rounded overflow-hidden border-2 transition-all duration-150 ${
                      index === selectedIndex
                        ? 'border-white ring-1 ring-white/50 opacity-100'
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    {!hasLightboxError ? (
                      <img
                        src={img}
                        alt={`Miniature ${index + 1}`}
                        
                        onError={() => setLightboxImgErrors((prev) => ({ ...prev, [index]: true }))}
                      />
                    ) : (
                      <div >
                        <span className="font-heading text-xs text-white/30">{productName[0]}</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </>
  );
}
