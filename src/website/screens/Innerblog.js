import Nav from "../components/nav/Component.js";
import InnerBlog from "../components/innerblog/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Blogs</title>
      </Helmet>
      
      <Nav />
      <InnerBlog />
      {/* <Footer2 /> */}
    </>
  );
};

export default Component;
