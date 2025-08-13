import Nav from "../components/nav/Component.js";
import Contact from "../components/contact/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us</title>
      </Helmet>
      
      <Nav />
      <Contact />
      {/* <Footer2 /> */}
    </>
  );
};

export default Component;
