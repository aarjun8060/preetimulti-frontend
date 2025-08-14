import { Helmet } from "react-helmet";
import Floatbtn from "../components/floatbtn/Component.js";
import Footer from "../components/footer/Component.js";
import Nav from "../components/nav/Component.js";

import "./../css/style.css";
import TermsComponent from "../components/privacy/terms.js";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions</title>
      </Helmet>
      <Nav />
      <TermsComponent />
      <Footer />
      <Floatbtn />
    </>
  );
};

export default Component;
