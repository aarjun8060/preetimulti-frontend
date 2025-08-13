import { useState, useEffect } from "react";
import "./component.css";
import API from "../../../lib/api";
import API_ENDPOINTS from "../../../lib/lib";
import LazyImage from "../../../lib/LazyImage";
import gft1 from "../../../asset/img/gft1.png";
import gft2 from "../../../asset/img/gft2.png";
import gft3 from "../../../asset/img/gft3.png";
const Component = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fallbackImages = [gft1, gft2, gft3];
  // const slides = [
  //   {
  //     image: "img/gift.jpg",
  //     title: "Most Wanted Cards",
  //     description: "This is the first slide of our automatic carousel.",
  //     buttonText: "Learn More",
  //   },
  //   {
  //     image: "img/gift1.jpg",
  //     title: "Gift Wrapping Items",
  //     description: "Discover more with this smooth fading transition.",
  //     buttonText: "Discover",
  //   },
  //   {
  //     image: "img/gift2.jpg",
  //     title: "Toys selling",
  //     description: "Experience the best with this automated slide show.",
  //     buttonText: "Get Started",
  //   },
  // ];

  // Change slide every 5 seconds
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        console.log("Fetching banner...");  // Debug log
        const response = await API.get(API_ENDPOINTS.WEBSITE.BANNER);
        setSlides(response.data.data);
        console.log("slides", slides);
      } catch (error) {
        console.error("Error fetching slides:", error);
      }
    };
    fetchBanner();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 50000); // Slide changes every 5 seconds

    return () => clearInterval(interval); // Cleanup on component unmount
  }, [currentIndex]);

  // Function to go to next slide
  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Function to go to previous slide
  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  return (
    <div id="site">
      <div className="carousel">
        {/* Previous Button */}
        <button className="carousel-btn prev" onClick={prevSlide}>
          <i className="ri-arrow-left-long-line"></i>
        </button>

        {/* Slides */}
        <div className="carousel-container">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`carousel-slide ${index === currentIndex ? "active" : ""}`}
            >
             <LazyImage
  src={slide.image ? `${API_ENDPOINTS.IMAGE_URL}${slide.image}` : ""}
  fallback={fallbackImages[index % 3]} // Dynamically selects fallback image
  alt={`Slide ${index + 1}`}
  className="carousel-background"
  style={{ width: "100%" }}
/>;

            </div>
          ))}
        </div>

        {/* Next Button */}
        <button className="carousel-btn next" onClick={nextSlide}>
          <i className="ri-arrow-right-long-line"></i>
        </button>

        {/* Pagination Dots */}
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <span
              key={index}
              className={`indicator-dot ${index === currentIndex ? "active-dot" : ""}`}
              onClick={() => setCurrentIndex(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Component;
