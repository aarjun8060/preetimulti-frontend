// import Topbar from "../components/topbar/Component.js";
import Nav from "../components/nav/Component.js";
import Forgot from "../components/forgot/Component.js";
// import Productpage from "../components/productpage/Component.js";
import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Forgot Password</title>
      </Helmet>
      <div className="noserch">
      <Nav />
      {/* <Productpage /> */}
      <Forgot />
      {/* <Footer2 /> */}
      </div>
    </>
  );
};

export default Component;
