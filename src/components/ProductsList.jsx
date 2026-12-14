import React, { useContext, useState } from 'react'
import Product from './Product'

import {
    FaSearch,
    FaFilter,
    FaThLarge,
    FaTimes,
    FaShoppingBag
} from 'react-icons/fa'
import { ThemeContext } from '../themeContext/ThemeProvider'

const ProductsList = ({ products, categories, dispatch }) => {
    console.log(products)
    const [searchInput, setSearchInput] = useState('')
    const [searchCats, setSearchCats] = useState('')
    const {theme} = useContext(ThemeContext)

   // Filter Products
    const filteredProducts = (products || []).filter((prod) => {

        const matchesSearch = prod.title
            .toLowerCase()
            .includes(searchInput.toLowerCase())

        const matchesCategory = searchCats
            ? prod.category === searchCats
            : true

        return matchesSearch && matchesCategory
    })

    // Clear Filters
    function handleClearFilter() {
        setSearchInput('')
        setSearchCats('')
    }

    return (
        <div className={` min-vh-100 py-4
        ${theme === 'light' ? 'bg-light' : 'bg-secondary'}
        `}>
        <div className="container-fluid">
              {/* Page Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">

                    <div>
                        <h2 className="fw-bold mb-1">
                            <FaShoppingBag className="text-primary me-2" />
                            Shop Products
                        </h2>

                        <p className="text-muted mb-0">
                            Discover products you'll love
                        </p>
                    </div>

                    <span className="badge bg-primary rounded-pill fs-6 mt-3 mt-md-0">
                        {filteredProducts.length} Products
                    </span>

                </div>

            <div className="row">
                    {/* Sidebar */}
                    <div className="col-lg-3 col-md-4">

                        <div className={`card border-0 shadow-sm rounded-4 
                            ${theme === 'dark' && ' text-bg-dark'}
                            `}>

                            <div className="card-body p-4">

                                <div className="d-flex align-items-center justify-content-between mb-4">

                                    <h5 className="fw-bold mb-0">
                                        <FaFilter className="text-primary me-2" />
                                        Filters
                                    </h5>

                                    <button
                                        className="btn btn-sm btn-outline-danger"
                                        onClick={handleClearFilter}
                                    >
                                        Clear
                                    </button>

                                </div>

                                {/* Search */}
                                <label className="form-label fw-semibold">
                                    Search Products
                                </label>

                                <div className="input-group mb-4">

                                    <span className="input-group-text bg-white">
                                        <FaSearch className="text-muted" />
                                    </span>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Search products..."
                                        value={searchInput}
                                        onChange={(e) =>
                                            setSearchInput(e.target.value)
                                        }
                                    />

                                </div>

                                {/* Categories */}
                                <label className="form-label fw-semibold">
                                    Categories
                                </label>

                                <select
                                    className="form-select mb-4"
                                    value={searchCats}
                                    onChange={(e) =>
                                        setSearchCats(e.target.value)
                                    }
                                >
                                    <option value="">
                                        All Categories
                                    </option>

                                    {categories.map((category, index) => (
                                        <option
                                            key={index}
                                            value={category}
                                        >
                                            {category}
                                        </option>
                                    ))}
                                </select>

                                {/* Active Filters */}
                                {(searchInput || searchCats) && (
                                    <div className="border-top pt-3">

                                        <small className="text-muted d-block mb-2">
                                            Active Filters
                                        </small>

                                        {searchInput && (
                                            <span className="badge bg-primary me-2 mb-2">
                                                {searchInput}
                                                <button
                                                    className="btn btn-sm text-white p-0 ms-2"
                                                    onClick={() =>
                                                        setSearchInput('')
                                                    }
                                                >
                                                    <FaTimes />
                                                </button>
                                            </span>
                                        )}

                                        {searchCats && (
                                            <span className="badge bg-info text-dark mb-2">
                                                {searchCats}
                                                <button
                                                    className="btn btn-sm text-dark p-0 ms-2"
                                                    onClick={() =>
                                                        setSearchCats('')
                                                    }
                                                >
                                                    <FaTimes />
                                                </button>
                                            </span>
                                        )}

                                    </div>
                                )}

                            </div>
                        </div>

                    </div>
               {/* Products Section */}
                    <div className="col-lg-9 col-md-8">

                        {/* Products Header */}
                        <div className={`card border-0 shadow-sm rounded-4 mb-4
                            ${theme === 'dark' && 'bg-dark text-white'}
                            `}>

                            <div className="card-body px-4 py-3">

                                <div className="d-flex flex-wrap justify-content-between align-items-center">

                                    <div>
                                        <h5 className="fw-bold mb-1">
                                            <FaThLarge className="text-primary me-2" />
                                            All Products
                                        </h5>

                                        <small className={`
                                            ${theme === 'light' ? 'text-muted' : 'text-danger'}
                                            `}>
                                            Showing {filteredProducts.length} of {products.length} products
                                        </small>
                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Product Grid */}
                        <div className="row g-3 g-lg-4">

                            {filteredProducts.length === 0 ? (

                                <div className="col-12">

                                    <div className="card border-0 shadow-sm rounded-4 text-center py-5">

                                        <div className="card-body">

                                            <FaSearch
                                                className="text-muted mb-3"
                                                size={40}
                                            />

                                            <h4 className="fw-bold">
                                                No Products Found
                                            </h4>

                                            <p className="text-muted">
                                                Try changing your search or category filter.
                                            </p>

                                            <button
                                                className="btn btn-primary"
                                                onClick={handleClearFilter}
                                            >
                                                Clear Filters
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ) : (

                                filteredProducts.map((prod) => (
                                    <Product
                                        key={prod.id}
                                        product={prod}
                                        dispatch={dispatch}
                                    />
                                ))

                            )}

                        </div>

                    </div>

                </div>

            </div>

            </div>
    )
}

export default ProductsList