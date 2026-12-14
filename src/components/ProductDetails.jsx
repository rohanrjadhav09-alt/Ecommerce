import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProductById } from '../api/productsAPI'
import { FaStar, FaShoppingCart, FaArrowLeft } from 'react-icons/fa'
import { ThemeContext } from '../themeContext/ThemeProvider'


const ProductDetails = () => {
    const {theme} = useContext(ThemeContext)
    const {ID} = useParams()
    console.log(ID)
    const [product, setProduct] = useState({})
     const [quantity, setQuantity] = useState(1)

    async function fetchProduct(){
        const data = await getProductById(ID)
        setProduct(data)

    }

    useEffect(()=>{
        fetchProduct()
    },[ID])

  return (
    <> 
      <div className={` min-vh-100 py-4 py-md-5
        ${theme === 'light' ? "bg-light" : "bg-secondary"}
        `}>

            <div className="container">

                {/* Back Button */}
                <Link
                    to="/dashboard"
                    className="btn btn-warning mb-4"
                >
                    <FaArrowLeft className="me-2" />
                    Back to Products
                </Link>

                {/* Product Card */}
                <div className={`card border-0 shadow-lg rounded-4 overflow-hidden
                    ${theme === 'dark' && 'bg-dark'}
                    `}>

                    <div className="row g-0">

                        {/* Product Image */}
                        <div className="col-md-5 bg-white d-flex align-items-center justify-content-center p-4 p-md-5">

                            <img
                                src={product.image}
                                alt={product.title}
                                className="img-fluid"
                                style={{
                                    maxHeight: '420px',
                                    objectFit: 'contain'
                                }}
                            />

                        </div>

                        {/* Product Information */}
                        <div className="col-md-7">

                            <div className="card-body p-4 p-lg-5">

                                {/* Category */}
                                <span className="badge bg-primary-subtle text-primary text-uppercase mb-3">
                                    {product.category}
                                </span>

                                {/* Title */}
                                <h2 className={`fw-bold mb-3
                                    ${theme === 'dark' && 'text-light'}
                                    `}>
                                    {product.title}
                                </h2>

                                {/* Rating */}
                                <div className="d-flex align-items-center mb-3">

                                    <span className="text-warning me-2">
                                        <FaStar />
                                    </span>

                                    <strong className={`${theme === 'dark' && 'text-light'}`}>
                                        {product.rating?.rate}
                                    </strong>

                                    <span className="text-muted ms-2">
                                        ({product.rating?.count} reviews)
                                    </span>

                                </div>

                                {/* Price */}
                                <h2 className="text-success fw-bold mb-4">
                                    ${product.price}
                                </h2>

                                <hr />

                                {/* Description */}
                                <h5 className={`fw-semibold mb-3
                                    ${theme === 'dark' && 'text-light'}
                                    `}>
                                    Product Description
                                </h5>

                                <p className="text-success lh-lg">
                                    {product.description}
                                </p>

                                {/* Quantity */}
                                <div className="d-flex align-items-center gap-3 my-4">

                                    <label className="fw-semibold">
                                        Quantity:
                                    </label>

                                    <div className="input-group" style={{ width: '130px' }}>

                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                setQuantity(q => Math.max(1, q - 1))
                                            }
                                        >
                                            -
                                        </button>

                                        <input
                                            type="number"
                                            className="form-control text-center"
                                            value={quantity}
                                            min="1"
                                            onChange={(e) =>
                                                setQuantity(
                                                    Math.max(1, Number(e.target.value) || 1)
                                                )
                                            }
                                        />

                                        <button
                                            className="btn btn-outline-secondary"
                                            onClick={() =>
                                                setQuantity(q => q + 1)
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                </div>

                                {/* Add to Cart */}
                                <button
                                    className="btn btn-primary btn-lg w-100 rounded-3 shadow-sm"
                                    onClick={() => {
                                        alert(
                                            `${quantity} item(s) added to cart`
                                        )
                                    }}
                                >
                                    <FaShoppingCart className="me-2" />
                                    Add to Cart
                                </button>

                                {/* Product Info */}
                                <div className="mt-4 text-muted small">
                                    <p className="mb-1">
                                        <strong>Product ID:</strong> {product.id}
                                    </p>

                                    <p className="mb-0">
                                        <strong>Category:</strong> {product.category}
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </>
  )
}

export default ProductDetails 