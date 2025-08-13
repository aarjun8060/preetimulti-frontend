import { useState, useEffect } from "react";
import Nav from "../components/nav/Component.js";
import Featureone from "../components/featureone/Component.js";
import CategorySlider from "../components/categorySlider/Component.js";
import Facilities from "../components/facilities/Component.js";
import Product from "../components/product/Component.js";
// import Moreproduct from "../components/moreproduct/Component.js";
import Aboutus from "../components/aboutus/Component.js";
import Ourpics from "../components/ourpics/Component.js";
import Footer from "../components/footer/Component.js";
import Floatbtn from "../components/floatbtn/Component.js";
import { ClipLoader } from "react-spinners";
import "./../css/style.css";
import { Helmet } from "react-helmet";


const Component = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // Show loader for 3 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        // ✅ Fullscreen Centered Black Loader
        <div className="fixed inset-0 flex items-center justify-center bg-white spinnerr">
          <ClipLoader color="#000000" size={60} />
        </div>
      ) : (
        // ✅ Main Content
        <>
        <Helmet>
        <title>Best Ecommerce Platform For Our Town</title>
      </Helmet>
          <Nav />
          <Featureone />
          <CategorySlider />
          <Product />
          {/* <Moreproduct /> */}
          <Facilities />
          <Aboutus />
          <Ourpics />
          <Footer />
          <Floatbtn />
        </>
      )}
    </>
  );
};

export default Component;
