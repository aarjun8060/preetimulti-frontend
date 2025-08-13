// import Topbar from "../components/topbar/Component.js";
import Nav from "../components/nav/Component.js";
import CHANGEPASSWORD from "../components/changepassword/Component.js";
// import Nav2 from "../components/nav2/Component.js";
// import Footer2 from "../components/footer2/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Change Password</title>
      </Helmet>
      
      <Nav />
      <CHANGEPASSWORD />
      {/* <Footer2 /> */}
    </>
  );
};

export default Component;
