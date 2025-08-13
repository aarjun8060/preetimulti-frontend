import Nav from "../components/nav/Component.js";
import Component from "../components/login/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Login = ({ setIsAuthenticated }) => {
  return (
    <>
      <Helmet>
        <title>Log In</title>
      </Helmet>
      <div className="noserch">
      <Nav />
      <Component setIsAuthenticated={setIsAuthenticated}/>
      {/* <Footer2 /> */}
      </div>
    </>
  );
};
export default Login;
