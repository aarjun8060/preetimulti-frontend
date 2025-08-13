import Nav from "../components/nav/Component.js";
import Signup from "../components/signup/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Sign up</title>
      </Helmet>
      <div className="noserch">
      <Nav />
      <Signup />
      {/* <Footer2 /> */}
      </div>
    </>
  );
};

export default Component;
