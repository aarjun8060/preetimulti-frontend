import Nav from "../components/nav/Component.js";
import Order from "../components/order/Component.js";

import { Helmet } from "react-helmet";

import "./../css/style.css";

const Component = () => {
  return (
    <>
      <Helmet>
        <title>Orders</title>
      </Helmet>
      
      <Nav />
      <Order />
      {/* <Footer2 /> */}
    </>
  );
};

export default Component;
