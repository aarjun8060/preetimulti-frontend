// import Topbar from "../components/topbar/Component.js";
import Nav from "../components/nav/Component.js";
import Editaddres from "../components/editaddres/Component.js";
// import Nav2 from "../components/nav2/Component.js";
import Floatbtn from "../components/floatbtn/Component.js";
import Footer from "../components/footer/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Profile</title>
      </Helmet>
      
      <Nav />
      <Editaddres />
      <Footer />
      <Floatbtn />
    </>
  );
};

export default Component;
