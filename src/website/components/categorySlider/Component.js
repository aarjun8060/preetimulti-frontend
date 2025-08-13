import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./component.css"; // Importing the custom CSS
import API from "../../../lib/api"; // Importing the API module
import API_ENDPOINTS from "../../../lib/lib"; // Importing the API endpoints
import LazyImage from "../../../lib/LazyImage";
import gft1 from "../../../asset/img/gft1.png";
import gft2 from "../../../asset/img/gft2.png";
import gft3 from "../../../asset/img/gft3.png";


const Component = () => {
  const [categories, setCategories] = useState([]);
    const fallbackImages = [gft1, gft2, gft3];
  
  const totalSlides = categories.length;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slidesToShow, setSlidesToShow] = useState(5); // Default for desktop
  const sliderRef = useRef(null);

  // Responsive behavior for adjusting slidesToShow
  const updateSlidesToShow = () => {
    const width = window.innerWidth;
    if (width < 480) {
      setSlidesToShow(2); // Mobile: 1 card
    } else if (width < 768) {
      setSlidesToShow(2); // Small devices: 2 cards
    } else if (width < 1224) {
      setSlidesToShow(4); // Tablets: 3 cards
    }else if (width < 1024) {
      setSlidesToShow(3); // Tablets: 3 cards
    }
     else {
      setSlidesToShow(5); // Desktops: 5 cards
    }
  };
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories...");  // Debug log
        const response = await API.get(API_ENDPOINTS.WEBSITE.HOMEPAGE);
        setCategories(response.data.data.category);
        console.log("categories",categories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);
  

  useEffect(() => {
    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);
    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);

 

  // Function to move to the next slide
  const nextSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => prev + 1);
    }
  };

  // Function to move to the previous slide
  const prevSlide = () => {
    if (!isTransitioning) {
      setIsTransitioning(true);
      setCurrentSlide((prev) => prev - 1);
    }
  };

  // Automatically slide every 3 seconds
  useEffect(() => {
    const autoSlide = setInterval(() => {
      nextSlide();
    }, 8000);

    return () => clearInterval(autoSlide);
  }, []);

  // Reset the slider when it reaches the cloned slides
  useEffect(() => {
    if (currentSlide === totalSlides) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(0); // Reset to the first card seamlessly
      }, 500); // Smooth transition timing
    } else if (currentSlide === -1) {
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentSlide(totalSlides - 1); // Jump to the last card
      }, 500);
    } else {
      setTimeout(() => {
        setIsTransitioning(false);
      }, 500); // Allow time for transitions before changing again
    }
  }, [currentSlide, totalSlides]);

  // Handle touch/swipe events for mobile
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide(); // Swipe left
    }

    if (touchStartX.current - touchEndX.current < -50) {
      prevSlide(); // Swipe right
    }
  };

  // Calculate the transform for sliding
  const slideStyle = {
    transform: `translateX(-${(currentSlide * 100) / slidesToShow}%)`,
    transition: isTransitioning ? "transform 0.5s ease-in-out" : "none",
  };

  return (
    <>
      <div className="my-top">
        <center>
          <p className="stay-theam">Most Wanted Cards</p>
          <hr className="stay-line" />
        </center>
        <div
      className="slider-container"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
        <div className="slider-container slid-top1">
          {/* Track containing all the cards */}
          <div className="slider-track" style={slideStyle} ref={sliderRef}>
          {categories.length > 0 ? (
  (categories.length > slidesToShow
    ? categories.concat(categories.slice(0, slidesToShow)) // Duplicate only if more items exist
    : categories
  ).map((cat, index) => (
    <Link to={`/product/${cat._id}`} className="city-card" key={index}>
      <div>
        <LazyImage
          src={cat.image ? `${API_ENDPOINTS.IMAGE_URL}${cat.image}` : ""}
          fallback={fallbackImages[index % 3]}
          alt={cat.name}
          className="category-image"
        />
        <div className="city-name">{cat.name}</div>
      </div>
    </Link>
  ))
) : (
  <p>No categories available</p>
)}



        </div>

          {/* Previous and Next buttons */}
          <button className="slider-button prev-button" onClick={prevSlide}>
            <i className="ri-arrow-left-s-line"></i> {/* Remix icon for previous */}
          </button>
          <button className="slider-button next-button" onClick={nextSlide}>
            <i className="ri-arrow-right-s-line"></i> {/* Remix icon for next */}
          </button>
        </div>
        </div>
      </div>
    </>
  );
};

export default Component;
