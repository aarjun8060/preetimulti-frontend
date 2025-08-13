// import Topbar from "../components/topbar/Component.js";
import Nav from "../components/nav/Component.js";
import Wishlist from "../components/wishlist/Component.js";
// import Nav2 from "../components/nav2/Component.js";
import Floatbtn from "../components/floatbtn/Component.js";
import Footer from "../components/footer/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Wishlist</title>
      </Helmet>
      
      <Nav />
      <Wishlist />
      <Footer />
      <Floatbtn />
    </>
  );
};

export default Component;
