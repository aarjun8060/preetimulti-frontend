import { Helmet } from "react-helmet";
import Floatbtn from "../components/floatbtn/Component.js";
import Footer from "../components/footer/Component.js";
import Nav from "../components/nav/Component.js";
import Privacy from "../components/privacy/Component.js";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>React app</title>
      </Helmet>
      <Nav />
      <Privacy />
      <Footer />
      <Floatbtn />
    </>
  );
};

export default Component;
