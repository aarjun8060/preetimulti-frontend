import Nav from "../components/nav/Component.js";
import Vieworder from "../components/vieworder/Component.js";
import Floatbtn from "../components/floatbtn/Component.js";
import Footer from "../components/footer/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Orders</title>
      </Helmet>
      
      <Nav />
      <Vieworder />
      <Footer />
      <Floatbtn />
      {/* <Footer2 /> */}
    </>
  );
};

export default Component;
