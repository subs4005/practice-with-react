import React from "react";
import "./Home.css";
import Product from "./product";
function Home() {
  return (
    <div className="home">
      <div className="home_container">
        <img
          src="https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/AprilUBS25/pc_april_ubs_2x._CB546883992_.png"
          alt="img"
          className="home_image"
        />
        <div className="home_row">
          <Product id="1" title="Resourse" price={100} rating={5} />
        </div>
      </div>
    </div>
  );
}

export default Home;
