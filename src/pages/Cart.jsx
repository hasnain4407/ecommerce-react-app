import React from 'react'
import './Cart.css'
const Cart = ({ cart, removeFromCart }) => {

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">My Cart</h2>

      {cart.length === 0 ? (
        <h4 className="text-center">Cart is Empty</h4>
      ) : (
        <>
          <div className="row">
            {cart.map((item, index) => (
              <div className="col-md-3 mb-4" key={index}>
                <div className="card">

                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body text-center">
                    <h5>{item.name}</h5>
                    <p>${item.price}</p>

                    <button
                      className="btn btn-danger mt-2"
                      onClick={() => removeFromCart(index)}
                    >
                      Remove
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>

      
          <h4 className="text-end fw-bold">
            Total Price : ${total}
          </h4>
        </>
      )}

    </div>
  )
}

export default Cart