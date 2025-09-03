import React from "react";
import "./header.css";

import SearchIcon from "@mui/icons-material/Search";
import { ShoppingBasket } from "@mui/icons-material";
function header() {
  return (
    <div className="header">
      <img
        className="Logo"
        src="https://1000logos.net/wp-content/uploads/2016/10/Amazon-Logo.jpg"
        alt="Logo"
      />
      <div className="header_Search">
        <input className="searchInput" type="text" />
        <SearchIcon className="search_Icon" />
      </div>

      <div className="header_nav">
        <div className="header_option">
          <span className="optionOne">Hello</span>
          <span className="optionTwo">SignIn</span>
        </div>
        <div className="header_option">
          <span className="optionOne">Return</span>
          <span className="optionTwo">&Order</span>
        </div>
        <div className="header_option">
          <span className="optionOne">Your</span>
          <span className="optionTwo">Prime</span>
        </div>
        <div className="basket">
          <ShoppingBasket />
          <span className="OptionOne BasketCount"> 0 </span>
        </div>
      </div>
    </div>
  );
}

export default header;
