import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer mt-5">

      <div className="container">

        <div className="row">

          
          <div className="col-md-4">
            <h5>E-Shop</h5>
            <p>
              Your one-stop fashion store with the best products and prices.
            </p>
          </div>

          
          <div className="col-md-4">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/products">Products</Link>
              </li>

              <li>
                <Link to="/cart">Cart</Link>
              </li>

              <li>
                <Link to="/login">Login</Link>
              </li>

            </ul>
          </div>

          
          <div className="col-md-4">
            <h5>Contact</h5>
            <p>Email: support@eshop.com</p>
            <p>Phone: +92 300 1234567</p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 E-Shop. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;