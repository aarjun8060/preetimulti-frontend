import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";

const LazyImage = ({ src, alt, className, fallback }) => {
  return (
    <LazyLoadImage
      src={src}
      alt={alt}
      className={className}
      effect="blur"
      onError={(e) => {
        e.target.src = fallback || "img/default-placeholder.png"; // Fallback image
      }}
    />
  );
};

export default LazyImage;
