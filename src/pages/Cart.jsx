
import React from 'react';
import { useNavigate } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Cart = ({ stateCart, dispatch }) => {
    const navigate = useNavigate();
    const cart = stateCart?.cart || [];
    const cartLength = cart.length;

    // Cart calculations
    const totalCartAmt = cart.reduce(
        (total, item) => total + Number(item.prodPrice) * item.quantity, 0
    );
    const delCharges = Number(stateCart?.deliveryCharges || 0);
    const platCharges = Number(stateCart?.platformCharges || 0);
    const dis = Number(stateCart?.discountPercentage || 0);
    const discountAmount = totalCartAmt * dis / 100;
    const finalCartAmount = totalCartAmt - discountAmount + delCharges + platCharges;

    const formatPrice = (amount) =>
        `₹${amount.toLocaleString('en-IN', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    function handleOrderNow() {
        navigate('/checkout', {
            state: { cart, totalCartAmt, discountAmount, delCharges, platCharges, finalCartAmount }
        });
    }

    return (
        <div className="container py-4">
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold mb-1">
                        <i className="bi bi-cart3 me-2"></i>Shopping Cart
                    </h3>
                    <small className="text-muted">{cartLength} Products in your cart</small>
                </div>
                <button className="btn btn-outline-primary" onClick={() => navigate('/dashboard')}>
                    <i className="bi bi-arrow-left me-2"></i>Back to Dashboard
                </button>
            </div>

            {/* Empty Cart */}
            {cartLength === 0 ? (
                <div className="card border-0 shadow-sm text-center py-5">
                    <div className="card-body">
                        <i className="bi bi-cart-x text-secondary" style={{ fontSize: '75px' }}></i>
                        <h4 className="fw-bold mt-3">Your Cart is Empty!</h4>
                        <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
                        <button className="btn btn-primary px-4 mt-2" onClick={() => navigate('/dashboard')}>
                            <i className="bi bi-shop me-2"></i>Start Shopping
                        </button>
                    </div>
                </div>
            ) : (
                <div className="row g-4">
                    {/* Cart Products */}
                    <div className="col-lg-8">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                                <h5 className="fw-bold mb-0">Cart Items ({cartLength})</h5>
                                <button className="btn btn-sm btn-outline-danger" onClick={() => dispatch({ type: "CLEAR_CART" })}>
                                    <i className="bi bi-trash me-1"></i>Clear Cart
                                </button>
                            </div>
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="ps-3">Product</th>
                                            <th>Price</th>
                                            <th>Quantity</th>
                                            <th>Total</th>
                                            <th>Remove</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cart.map((p) => (
                                            <tr key={p.prodId}>
                                                <td className="ps-3">
                                                    <span className="fw-semibold">{p.prodTitle}</span>
                                                </td>
                                                <td>{formatPrice(Number(p.prodPrice))}</td>
                                                <td>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <button className="btn btn-sm btn-outline-secondary"
                                                            onClick={() => dispatch({ type: "DESCRESE_QUANTITY", payload: p.prodId })}>
                                                            -
                                                        </button>
                                                        <span className="fw-bold">{p.quantity}</span>
                                                        <button className="btn btn-sm btn-outline-primary"
                                                            onClick={() => dispatch({ type: "INCREASE_QUANTITY", payload: p.prodId })}>
                                                            +
                                                        </button>
                                                    </div>
                                                </td>
                                                <td className="fw-bold text-success">
                                                    {formatPrice(Number(p.prodPrice) * p.quantity)}
                                                </td>
                                                <td>
                                                    <button className="btn btn-sm btn-outline-danger" title="Remove Product"
                                                        onClick={() => dispatch({ type: "REMOVE_PRODUCT", payload: p.prodId})}>
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-4">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-primary text-white py-3">
                                <h5 className="fw-bold mb-0">Order Summary</h5>
                            </div>
                            <div className="card-body">
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Product Amount</span>
                                    <span className="fw-semibold">{formatPrice(totalCartAmt)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Delivery Charges</span>
                                    <span>{formatPrice(delCharges)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Platform Charges</span>
                                    <span>{formatPrice(platCharges)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Discount ({dis}%)</span>
                                    <span className="text-success fw-semibold">- {formatPrice(discountAmount)}</span>
                                </div>
                                <hr />
                                <div className="d-flex justify-content-between mb-3">
                                    <h5 className="fw-bold">Grand Total</h5>
                                    <h5 className="fw-bold text-success">{formatPrice(finalCartAmount)}</h5>
                                </div>
                                <button className="btn btn-success w-100 py-2 fw-bold" onClick={handleOrderNow}>
                                    <i className="bi bi-bag-check me-2"></i>Order Now
                                </button>
                                <button className="btn btn-outline-primary w-100 mt-2" onClick={() => navigate('/dashboard')}>
                                    <i className="bi bi-arrow-left me-2"></i>Continue Shopping
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;