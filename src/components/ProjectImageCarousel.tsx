"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface ProjectImageCarouselProps {
  images?: string[];
  projectTitle: string;
}

export function ProjectImageCarousel({
  images,
  projectTitle,
}: ProjectImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const minSwipeDistance = 50;

  const hasImages = images && images.length > 0;
  const imageCount = images?.length || 0;

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? imageCount - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === imageCount - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      goToNext();
    } else if (isRightSwipe) {
      goToPrevious();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      goToPrevious();
    } else if (e.key === "ArrowRight") {
      goToNext();
    }
  };

  // Reset to first image when images array changes
  if (images && currentIndex >= images.length) {
    setCurrentIndex(0);
  }

  if (!hasImages) {
    return (
      <div className="relative aspect-video bg-gradient-to-br from-neutral-800 to-neutral-900 border-b border-neutral-700">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl font-bold text-neutral-700 mb-2">
              {projectTitle.substring(0, 2).toUpperCase()}
            </div>
            <div className="text-xs text-neutral-600">
              Project Screenshot Placeholder
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-video bg-gradient-to-br from-neutral-800 to-neutral-900 border-b border-neutral-700 group"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label={`${projectTitle} screenshots`}
    >
      {/* Image Display */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="w-full h-full flex items-center justify-center bg-neutral-900">
              {/* Placeholder for actual image - replace with Next.js Image component when images are available */}
              {/* <div className="text-center">
                <div className="text-4xl font-bold text-neutral-700 mb-2">
                  {projectTitle.substring(0, 2).toUpperCase()}
                </div>
                <div className="text-xs text-neutral-600 mb-1">
                  Screenshot {index + 1} of {imageCount}
                </div>
                <div className="text-xs text-neutral-700">{image}</div>
              </div> */}
              {/* Uncomment when actual images are available: */}
              <Image
                src={image}
                alt={`${projectTitle} screenshot ${index + 1}`}
                fill
                className="object-cover"
              />
             
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows (only show if multiple images) */}
      {imageCount > 1 && (
        <>
          <button
            onClick={goToPrevious}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-md bg-neutral-900/80 backdrop-blur-sm border border-neutral-700 text-neutral-300 hover:text-accent-500 hover:border-accent-600 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2} />
          </button>

          <button
            onClick={goToNext}
            aria-label="Next image"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-md bg-neutral-900/80 backdrop-blur-sm border border-neutral-700 text-neutral-300 hover:text-accent-500 hover:border-accent-600 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2} />
          </button>
        </>
      )}

      {/* Position Indicators */}
      {imageCount > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              aria-label={`Go to image ${index + 1}`}
              className={`w-2 h-2 rounded-full transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 ${
                index === currentIndex
                  ? "bg-accent-500 w-6"
                  : "bg-neutral-600 hover:bg-neutral-500"
              }`}
            />
          ))}
        </div>
      )}

      {/* Image Counter */}
      {imageCount > 1 && (
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-neutral-900/80 backdrop-blur-sm border border-neutral-700 text-xs font-medium text-neutral-400">
          {currentIndex + 1} / {imageCount}
        </div>
      )}
    </div>
  );
}
