import Nav from "../components/nav/Component.js";
import Blog from "../components/blog/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Blogs</title>
      </Helmet>
      <Nav />
      <Blog />
    </>
  );
};

export default Component;
