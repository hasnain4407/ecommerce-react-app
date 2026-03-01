import React from "react";
import products from "../data/products";

const Products = ({ addToCart }) => {
  return (
    <div className="container my-5">

      <h2 className="text-center fw-bold mb-4">
        Our Products
      </h2>

      <div className="row">

        {products.map((item) => (

          <div className="col-md-3 mb-4" key={item.id}>

            <div className="card h-100 shadow-sm border-0 product-card">

              
              <img
                src={item.image}
                className="card-img-top"
                alt={item.name}
                style={{
                  height: "250px",
                  objectFit: "cover"
                }}
              />

              <div className="card-body text-center">

              
                <span className="badge bg-secondary mb-2">
                  {item.category}
                </span>

                
                <h5 className="fw-bold">
                  {item.name}
                </h5>

              
                <p className="text-primary fw-semibold">
                  ${item.price}
                </p>

            
                <button
                  className="btn btn-dark w-100"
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
  );
};

export default Products;