import React from 'react'
import Logo from "../assets/images/logo.png";
import Search from "./Search";
import { Link } from "react-router-dom";
const Header = ({ cartItems }) => {

    return (
        <nav className="navbar row sticky-top">
            <Link to="/" className="col-12 col-md-3">
                <div className="navbar-brand">
                    <img width="150px" src={Logo} />
                </div>
            </Link>
            <Search />
            <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
                <Link to="/cart">
                    <span id="cart" className="ml-3">Cart</span>
                    <span className="ml-1" id="cart_count">{cartItems.length}</span>
                </Link>

            </div>
        </nav>

    )
}

export default Header;