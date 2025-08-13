// import { Link } from "react-router-dom";
import React, { useState, useEffect } from 'react';
// import "./component.css";

const Component = ({ product }) => {
  const [activeTab, setActiveTab] = useState('News');

  const openPage = (pageName, color) => {
    setActiveTab(pageName);
    document.documentElement.style.setProperty('--active-tab-color', color);
  };

  useEffect(() => {
    // Default open tab on initial render
    document.getElementById("defaultOpen").click();
  }, []);


  return (
    <>
      <div className="App">
       
        <button
          className={`tablink ${activeTab === 'News' ? 'active' : ''}`}
          onClick={() => openPage('News', 'white')}
          id="defaultOpen"
        >
          Product Detail
        </button>
        <button
          className={`tablink ${activeTab === 'Contact' ? 'active' : ''}`}
          onClick={() => openPage('Contact', 'white')}
        >
          Description
        </button>
        

        
        {activeTab === 'News' && (
          <div id="News" className="tabcontent">
            <h4>Product Detail</h4>
            <p className="details"><strong>Sku:</strong> {product?.sku}</p>
            <p className="details"><strong>Weight:</strong> {product?.weight}(in Kg)</p>
            <p className="details"><strong>Tags:</strong>{product?.tags}</p>
            <p className="details"><strong>Slug:</strong>{product?.slug}</p>
            <p className="details"><strong>Meta Title:</strong>{product?.meta_title}</p>
            <p className="details"><strong>Meta Description:</strong>{product?.meta_description}</p>

          </div>
        )}
        {activeTab === 'Contact' && (
          <div id="Contact" className="tabcontent">
            <h4>Description</h4>
            <p className="details">
              <strong>Short Description:</strong> {product?.short_description}
            </p>
            <p className="details">
              <strong>Long Description:</strong>
              <span dangerouslySetInnerHTML={{ __html: product?.long_description }} />
            </p>
          </div>

        )}
        
      </div>
    </>

  );
};

export default Component;
