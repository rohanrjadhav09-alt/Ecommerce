import React, { useEffect, useState } from 'react'
import { getProducts } from '../api/productsAPI'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import ProductsList from "../components/ProductList.jsx";

const Dashborad = ({loggedUser, setLoggedUser, dispatch, cartLength}) => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])

  async function fetchData(){
    const data = await getProducts()
    setProducts(data)
    const cats = [...new Set(data.map((p)=> p.category))]
    setCategories(cats)
  }

  useEffect(()=>{
    fetchData()
  },[])
console.log(products)
  return (
    <>
    <Navbar loggedUser={loggedUser} setLoggedUser={setLoggedUser} cartLength={cartLength}/>

    <ProductsList  products={products} categories={categories} dispatch={dispatch}/>

    <Footer />
</>
  )
}

export default Dashborad