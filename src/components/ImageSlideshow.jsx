import { useEffect, useState } from 'react';

export default function ImageSlideshow({
  images,
  alt,
  intervalMs = 2000,
  className = '',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (images.length <= 1 || isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [images, intervalMs, isPaused]);

  if (images.length === 0) {
    return null;
  }

  return (
    <div
      className={`slideshow ${className}`.trim()}
      aria-label={alt}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`${alt} ${index + 1} of ${images.length}`}
          className={`slideshow__slide${index === activeIndex ? ' slideshow__slide--active' : ''}`}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
      ))}
      {images.length > 1 && (
        <div className="slideshow__dots">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`slideshow__dot${index === activeIndex ? ' slideshow__dot--active' : ''}`}
              aria-label={`Show image ${index + 1} of ${images.length}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
