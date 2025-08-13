import React, { useState, useEffect, useRef } from 'react';
import './component.css';
import { Link, useLocation } from "react-router-dom";
import API from '../../../../lib/api';
import API_ENDPOINTS from '../../../../lib/lib';
import { useParams } from 'react-router-dom';
import LazyImage from '../../../../lib/LazyImage';


const Component = () => {
  const { id } = useParams();

  const [selectedCategoryIds, setSelectedCategoryIds] = useState(id ? [id] : []);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || "";
  const pageQuery = parseInt(searchParams.get("page")) || 1; // Get page number from URL
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(pageQuery);
  const [totalPages, setTotalPages] = useState(1); // Total pages from API response


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("Fetching categories...");  // Debug log
        const response = await API.get(API_ENDPOINTS.WEBSITE.ALLCATEGORYFETCH);
        setCategories(response.data.data);
        console.log("categories", categories);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    fetchCategories();
  }, []);


  const [isOpen, setIsOpen] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState("");


  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const newSearchParams = new URLSearchParams(location.search);
      newSearchParams.set("page", newPage);
      window.history.pushState({}, "", `${location.pathname}?${newSearchParams.toString()}`);
    }
  };
  const [sortOption, setSortOption] = useState('');

  const handleSelect = (option) => {
    // setSelectedFloor(floor);
    setIsOpen(false);

    let sortParam = '';

    switch (option) {
      case 'Name A to Z':
        sortParam = 'name:asc';
        break;
      case 'Name Z to A':
        sortParam = 'name:dasc';  // This is essentially the same as 'Name A to Z'
        break;
      case 'Price, Low To High':
        sortParam = 'actual_price:asc';
        break;
      case 'Price, High To Low':
        sortParam = 'actual_price:desc';
        break;
      default:
        sortParam = 'createdAt:desc'; // Default sorting by latest
    }

    setSortOption(sortParam);
  };

  const [isNavOpen, setIsNavOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [isListView, setIsListView] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [selectedTags, setSelectedTags] = useState("");
  const [priceRange, setPriceRange] = useState(0); // Default price range starts at min value
  // Compute min and max prices dynamically
  // const minPrice = Math.min(...products.map(p => p.actual_price));
  const minPrice = 0;
  const maxPrice = products.length > 0 ? Math.max(...products.map(p => p.actual_price)) : 0;
  const [rangeValues, setRangeValues] = useState({ min: 0, max: 50000 });
  const minSliderRef = useRef(null);
  const maxSliderRef = useRef(null);
  const displayRef = useRef(null);

  useEffect(() => {
    updateDisplay();
  }, [rangeValues]);

  const updateDisplay = () => {
    if (displayRef.current) {
      displayRef.current.textContent = `₹${rangeValues.min} - ₹${rangeValues.max}`;
    }
  };

  const handleSliderChange = () => {
    let slide1 = parseFloat(minSliderRef.current.value);
    let slide2 = parseFloat(maxSliderRef.current.value);

    if (slide1 > slide2) {
      let tmp = slide2;
      slide2 = slide1;
      slide1 = tmp;
    }

    setRangeValues({ min: slide1, max: slide2 });
  };
  // console.log('minPrice - ',minPrice);
  // console.log('maxPrice - ',maxPrice);

  const fetchProducts = async () => {
    const params = {
      categoryId: selectedCategoryIds.length > 0 ? selectedCategoryIds : [],
      search: searchQuery,
      minPrice: rangeValues.min, // Use min value from slider
      maxPrice: rangeValues.max, // Use max value from slider
      tags: selectedTags,
      page: currentPage,
      limit: 12,
      sort: sortOption,
    };

    try {
      const response = await API.get(API_ENDPOINTS.WEBSITE.ALLPRODUCTFETCH, { params });
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, [selectedCategoryIds, selectedTags, rangeValues, searchQuery, currentPage, sortOption]);

  const showList = (e) => {
    e.preventDefault();
    setIsListView(true);
  };

  const showGrid = (e) => {
    e.preventDefault();
    setIsListView(false);
  };
  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const toggleAccordion = (index, e) => {
    e.stopPropagation(); // Prevents sidebar from closing
    if (activeAccordion !== index) {
      setActiveAccordion(index);
    }
  };

  // price





  const handleFilterChange = (categoryId) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId) // Remove if already selected
        : [...prev, categoryId] // Add if not selected
    );
  };

  const handlePriceChange = (e) => {
    e.stopPropagation(); // Prevents accordion from closing
    setPriceRange(e.target.value);
  };
  const handleTagSelection = (tag) => {
    setSelectedTags((prevTags) => {
      const tagsArray = prevTags ? prevTags.split(", ") : [];
      return tagsArray.includes(tag)
        ? tagsArray.filter(t => t !== tag).join(", ") // Remove if exists
        : [...tagsArray, tag].join(", "); // Add new tag
    });
  };
  const handleApply = () => {
    console.log("Applied Filters:", {
      categories: selectedCategoryIds,
      tags: selectedTags,
      price: priceRange,
    });
    fetchProducts(); // Fetch products with applied filters
  };

  const handleCancel = () => {
    setSelectedCategoryIds(id ? [id] : []);
    setSelectedTags("");
    setPriceRange(minPrice);
  };






  // Accordion Content
  const accordionContent = {
    Category: (
      <>
        {categories.map((category, index) => (
          <p key={index} className="arow-flx2" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              checked={selectedCategoryIds.includes(category._id)}
              onChange={() => handleFilterChange(category._id)}
            />
            &nbsp;<span className="price">{category.name}</span>
          </p>
        ))}
      </>
    ),
    Tags: (
      <>
        {[...new Set(products.flatMap((product) => product.tags))].map((tag, index) => (
          <p key={index} className="arow-flx2" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              checked={selectedTags.split(", ").includes(tag)}
              onChange={() => handleTagSelection(tag)}
            />
            &nbsp;<span className="price">{tag}</span>
          </p>
        ))}
        <p className="selected-tags">Selected Tags: {selectedTags || "None"}</p>
      </>
    ),
    Price: (
      <>
        <div>
          {/* <p>Price Range</p> */}
          <div className="range-slider">
            <span className="rangeValues" ref={displayRef}></span>
            <input
              ref={minSliderRef}
              value={rangeValues.min}
              min="0"
              max="50000"
              step="500"
              type="range"
              onChange={handleSliderChange}
            />
            <input
              ref={maxSliderRef}
              value={rangeValues.max}
              min="0"
              max="50000"
              step="500"
              type="range"
              onChange={handleSliderChange}
            />

          </div>
        </div>

      </>

    ),
  };



  return (
    <>
      <div id="filterid">
        <div className="container">
          <div className="row cont-top">
            <div className="col-sm-9 col-5">
              <div id="mySidenav" className={`sidenav ${isNavOpen ? "open" : ""}`}>
                <span className="closebtn2" onClick={toggleNav}>
                  &times;
                </span>
                <div className="row">
                  <div className="col-sm-12">
                    <div className="accordion">
                      {["Category", "Tags", "Price"].map((section, index) => (
                        <div
                          className={`content-container ${activeAccordion === index ? "active" : ""}`}
                          key={index}
                          onClick={(e) => toggleAccordion(index, e)}
                        >
                          <div className="question">{section}</div>
                          <div className="answer">{activeAccordion === index && accordionContent[section]}</div>
                        </div>
                      ))}
                    </div>
                    {/* Apply & Cancel Buttons */}
                    <div className="filter-buttons">
                      <button className="apply-btn" onClick={handleApply}>
                        Apply
                      </button>
                      <button className="cancel-btn" onClick={handleCancel}>
                        Cancel
                      </button>
                    </div>

                  </div>
                </div>
              </div>
              <p className="arow-flx">
                <span className="arow-flx" style={{ fontSize: '21px', color: '#585656c7', cursor: 'pointer' }} onClick={toggleNav}>
                  <i className="ri-equalizer-line"></i>
                  <label style={{ marginTop: '6px', fontSize: '21px', color: '#585656c7', fontWeight: '500' }}>&nbsp; Filters</label>
                </span>
              </p>
            </div>
            <div className="col-sm-3 col-7">

              <div className={`custom-select ${isOpen ? 'open' : ''}`}>
                <div className="form-group m_seect">
                  <div className="select-top" onClick={() => setIsOpen(!isOpen)}>
                    <span>{selectedFloor ? selectedFloor : 'Sort By'}</span>
                    <i class="ri-arrow-down-s-line"></i> {/* Font Awesome dropdown icon */}
                  </div>
                  <ul className="select-options">
                    <li onClick={() => handleSelect("Name A to Z")}>Name A to Z</li>
                    <li onClick={() => handleSelect("Name Z to A")}>Name Z to A</li>
                    <li onClick={() => handleSelect("Price, Low To High")}>Price, Low To High</li>
                    <li onClick={() => handleSelect("Price, High To Low")}>Price, High To Low</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container">
          <div className=" stay_grid">
            <div className="abc">
              <button className="grd-bot btn-grid" onClick={showGrid}>
                <i className="ri-grid-fill"></i> &nbsp; &nbsp;Grid View
              </button>
            </div>
            <div className="cdf">
              <button className="grd-bot btn-list" onClick={showList}>
                <i className="ri-align-justify"></i> &nbsp; &nbsp; List View
              </button>
            </div>
          </div>
        </div>

        <div className={`container-fluid product_side1 grid-container ${isListView ? 'list-view' : ''}`}>
          <div className="row">
            {products.length > 0 ? (
              products.map((product, index) => (
                <div className="col-6 col-sm-6 col-md-6 col-lg-4 col-xl-4 col-xxl-3 m-side" key={index}>
                  <Link to={`/Singleproduct/${product._id}/${product.categoryId}`} className="as">
                    <div className="card product_card">
                      <div className='main_relative'>
                        <LazyImage
                          src={
                            product.images && product.images.length > 0
                              ? `${API_ENDPOINTS.IMAGE_URL}${product.images[0]}` // Use the first image
                              : `img/gft${(index % 3) + 1}.png` // Fallback default image
                          } className="img-responsive hut-image2" alt={product.name}
                          fallback={`img/gft${(index % 3) + 1}.png`}
                        />
                        {/* <img src={product.src} className="img-responsive card-img-top" alt={product.name} /> */}
                        {/* <div className='feature_bot'>
                        <div className='feature_bot1'>
                          featured
                        </div>
                        <div className='feature_bot2'>
                          10% off
                        </div>

                      </div> */}
                      </div>

                      <div className="card-body product_text">
                        <h5 className="product_head">
                          {product.name
                            ? product.name.length > 16
                              ? product.name.substring(0, 16) + "..."
                              : product.name
                            : ""}
                        </h5>

                        <div className='subtitle_flx'>
                          <div className='subtitle_flx1'>
                            <i className='ri-star-fill star_icn'></i>
                          </div>
                          <div className='subtitle_flx2'>
                            <p className="product_txt1 m-0">
                              {product.short_description
                                ? product.short_description.length > 21
                                  ? product.short_description.substring(0, 21) + "..."
                                  : product.short_description
                                : ""}
                            </p>
                          </div>


                        </div>
                        <hr className="line2" />
                        {/* <p className="product_txt1 mb-1">{product.price}</p> */}
                        {/* <button className="bot01">View details&nbsp;&nbsp; <i className="fa fa-angle-double-right"></i></button> */}

                        <div class="price">
                          <div class="price_icn">
                            <p class="product_txt1 m-0">₹ {product.confirm_price}</p>
                          </div>
                          <div className="price_txt">
                            <Link to={`/Singleproduct/${product._id}/${product.categoryId}`} className="as">
                              <p className="product_txt1 m-0">View Details</p>
                            </Link>
                          </div>

                        </div>

                      </div>
                    </div>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-center w-100">Loading products...</p>
            )}
          </div>
        </div>
        <div className="page_block">
          <ul className="pagination">
            {/* Previous Button */}
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <a className="page-link" href="#" onClick={() => handlePageChange(currentPage - 1)}>
                <i className="ri-arrow-left-s-line"></i>
              </a>
            </li>

            {/* Page Numbers */}
            {[...Array(totalPages)].map((_, index) => (
              <li key={index} className={`page-item ${currentPage === index + 1 ? "active" : ""}`}>
                <a className="page-link" href="#" onClick={() => handlePageChange(index + 1)}>
                  {index + 1}
                </a>
              </li>
            ))}

            {/* Next Button */}
            <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
              <a className="page-link" href="#" onClick={() => handlePageChange(currentPage + 1)}>
                <i className="ri-arrow-right-s-line"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Component;
