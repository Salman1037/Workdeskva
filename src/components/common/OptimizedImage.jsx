import React, { useState } from 'react';

const OptimizedImage = ({
  src,
  alt,
  className,
  width,
  height,
  priority = false,
  placeholder = '/assets/images/placeholder.jpg'
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  // Handle image loading
  const handleLoad = () => {
    setIsLoading(false);
  };

  // Handle image error
  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  // Ensure src starts with correct path
  const imageSrc = src.startsWith('/') ? src : `/assets/images/${src}`;

  return (
    <div className={`image-wrapper ${className || ''}`} style={{ position: 'relative' }}>
      {isLoading && (
        <div className="image-placeholder" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: '#f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="loading-spinner"></div>
        </div>
      )}
      <img
        src={hasError ? placeholder : imageSrc}
        alt={alt || ''}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        onLoad={handleLoad}
        onError={handleError}
        style={{
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out',
          maxWidth: '100%',
          height: 'auto'
        }}
      />
    </div>
  );
};

export default OptimizedImage;