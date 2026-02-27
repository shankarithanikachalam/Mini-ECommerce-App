import React, { Fragment } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
export default function Cart({ cartItems, setCartItems }) {
    const [completeOrder, setCompleteOrder] = useState(false);
    const increaseQty = (item) => {
        if (item.product.stock > item.qty) {
            // setCartItems(state => state + 1);
            const updatedCartItems = cartItems.map(i => {
                if (i.product._id === item.product._id) {
                    i.qty += 1;
                }
                return i;
            })
            setCartItems(updatedCartItems);
        }
    };

    const decreaseQty = (item) => {
        if (item.qty > 1) {
            const updatedCartItems = cartItems.map(i => {
                if (i.product._id === item.product._id) {
                    i.qty--;
                }
                return i;
            })
            setCartItems(updatedCartItems);
        }
    }
    const deleteCartItems = (item) => {
        const updatedCartItems = cartItems.filter(i => {
            if (i.product._id !== item.product._id) {
                return true;
            }

        })
        setCartItems(updatedCartItems);
    }
    const placeOrder = () => {
        fetch(import.meta.env.VITE_REACT_APP_API_URL + "/order", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cartItems)
        }).then(() => {
            setCartItems([]);
            setCompleteOrder(true);
            toast.success("Order placed successfully");
        })


    }



    return (
        <>
            {cartItems && cartItems.length > 0 ?
                <Fragment>
                    <div class="container container-fluid">
                        <h2 class="mt-5">Your Cart: <b>{cartItems.length} items</b></h2>

                        <div class="row d-flex justify-content-between">
                            <div class="col-12 col-lg-8">
                                {cartItems.map((item) => <Fragment>
                                    <hr />
                                    <div class="cart-item">
                                        <div class="row">
                                            <div class="col-4 col-lg-3">
                                                <img src={item.product.images[0].image} alt={item.product.name} height="90" width="115" />
                                            </div>

                                            <div class="col-5 col-lg-3">
                                                <Link to={`/product/${item.product._id}`}>{item.product.name}</Link>
                                            </div>


                                            <div class="col-4 col-lg-2 mt-4 mt-lg-0">
                                                <p id="card_item_price">${item.product.price}</p>
                                            </div>

                                            <div class="col-4 col-lg-3 mt-4 mt-lg-0">
                                                <div class="stockCounter d-inline">
                                                    <span onClick={() => decreaseQty(item)} class="btn btn-danger minus">-</span>
                                                    <input type="number" class="form-control count d-inline" value={item.qty} readOnly />
                                                    <span onClick={() => increaseQty(item)} class="btn btn-primary plus">+</span>
                                                </div>
                                            </div>

                                            <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                                                <i id="delete_cart_item" onClick={() => deleteCartItems(item)} className="fa fa-trash btn btn-danger"></i>
                                            </div>
                                        </div>
                                    </div>
                                </Fragment>)}
                            </div>

                            <div class="col-12 col-lg-3 my-4">
                                <div id="order_summary">
                                    <h4>Order Summary</h4>
                                    <hr />
                                    <p>Subtotal:  <span class="order-summary-values">{cartItems.reduce((acc, item) => (item.qty + acc), 0)} (Units)</span></p>
                                    <p>Est. total: <span class="order-summary-values">${cartItems.reduce((acc, item) => (item.product.price * item.qty + acc), 0)}</span></p>
                                    <hr />
                                    <button onClick={placeOrder} id="checkout_btn" class="btn btn-primary btn-block">Place Order</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Fragment>
                : !completeOrder ?
                    <Fragment>
                        <div className="empty-cart">
                            <div class="container container-fluid h-100 d-flex flex-column justify-content-center align-items-center">
                                <h2 class="mt-5">Your cart is empty</h2>
                            </div>
                        </div>
                    </Fragment> :
                    <div>
                        <div class="container container-fluid h-100 d-flex flex-column justify-content-center align-items-center">
                            <h2 class="mt-5">Your order has been placed successfully</h2>
                        </div>
                    </div>}
        </>

    )
}