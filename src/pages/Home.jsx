import React, { useState } from "react";
import "./Home.css";

import categories from "../data/category";
import products from "../data/products";

const Home = ({ addToCart }) => {

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">Welcome to E-Shop</h2>

      

      <div
        id="carouselExampleDark"
        className="carousel carousel-dark slide"
        data-bs-ride="carousel"
      >

        
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1"></button>
          <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2"></button>
        </div>

        
        <div className="carousel-inner">

          <div className="carousel-item active" data-bs-interval="3000">
            <img
              src="https://template.canva.com/EAFbXnqgupM/2/0/1600w-0WmrakQwsR4.jpg"
              className="d-block w-100"
              alt="slide"
            />
          </div>

          <div className="carousel-item" data-bs-interval="3000">
            <img
              src="https://template.canva.com/EAE6GJRFBO8/2/0/1600w-EQntJWpYr4w.jpg"
              className="d-block w-100"
              alt="slide"
            />
          </div>

          <div className="carousel-item" data-bs-interval="3000">
            <img
              src="https://template.canva.com/EAF2AJBIDRg/2/0/1600w-EUsPzwqb1dY.jpg"
              className="d-block w-100"
              alt="slide"
            />
          </div>

        </div>

        
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleDark"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>

      

      <div className="container mt-5">

        <h2 className="text-center mb-4">Shop by Category</h2>

        <div className="text-center mb-3">
          <button
            className="btn btn-primary"
            onClick={() => setSelectedCategory("All")}
          >
            All Products
          </button>
        </div>

        <div className="row">

          {categories.map((item) => (

            <div
              className="col-md-3 text-center"
              key={item.id}
              onClick={() => setSelectedCategory(item.name)}
              style={{ cursor: "pointer" }}
            >

              <img
                src={item.image}
                alt={item.name}
                className="img-fluid rounded-circle"
                style={{ height: "150px", width: "150px", objectFit: "cover" }}
              />

              <h5 className="mt-2">{item.name}</h5>

            </div>

          ))}

        </div>
      </div>


      

      <div className="container my-5">

        <h2 className="text-center mb-4">
          {selectedCategory === "All"
            ? "Featured Products"
            : selectedCategory + " Products"}
        </h2>

        <div className="row">

          {filteredProducts.map((item) => (

            <div className="col-md-3 mb-4" key={item.id}>

              <div className="card">

                <img
                  src={item.image}
                  className="card-img-top product-img"
                  alt={item.name}
                />

                <div className="card-body text-center">
                  <h5>{item.name}</h5>
                  <p>${item.price}</p>

                  <button
                    className="btn btn-dark"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>

              </div>

            </div>

          ))}

        </div>
      </div>

    </div>
  );
};

export default Home;