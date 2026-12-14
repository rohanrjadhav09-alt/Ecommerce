import React, { useContext, useReducer } from 'react'
import { Link } from 'react-router-dom'
import { ThemeContext } from '../themeContext/ThemeProvider'
import cartReducer, { initialState } from '../cartReducer/cartReducer'
import ProductsList from "../components/ProductsList";

const Product = ({ product , dispatch}) => {
    // console.log(product)
    const {theme} = useContext(ThemeContext)
    return (
        <div className="col-12 col-md-6 col-lg-3">
            <div className={`card 
            ${theme === 'dark' && 'bg-dark'}
            `}
            
            style={{width: "18rem"}}>
                <img src={product.image} className="card-img-top customImgCard" alt="..." />
                    <div className="card-body">
                        <h5 className="card-title text-danger">{product.title}</h5>
                        <p className='lead text-danger'>
                            Price : &#8377; {product.price}
                        </p>
                        <Link to={`/dashboard/product-details/${product.id}`} className="btn btn-primary me-2">Read More</Link>
                        <button className='btn btn-success' 
                        onClick={()=>dispatch({type:"ADD_TO_CART",payload:{
                            prodId:product.id,
                            prodTitle:product.title,
                            prodPrice:product.price
                        }})}
                        >Add To Cart</button>
                    </div>
            </div>
        </div>
    )
}

export default Product