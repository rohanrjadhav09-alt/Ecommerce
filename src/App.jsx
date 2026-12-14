
import React, { useReducer, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './Pages/Register'
import './App.css'
import Login from './Pages/Login'
import Dashboard from './Pages/DashBoard'
import ProductsList from "./components/ProductList.jsx";
import ProductDetails from './components/ProductDetails'
import Cart from './Pages/Cart'
import cartReducer, { initialState } from './cartReducer/cartReducer'
import firstImg from './assets/firstimage.jpg'

const App = () => {
  const [loggedUser, setLoggedUser] = useState()
  const [stateCart, dispatch] = useReducer(cartReducer, initialState)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />} />

        <Route path='/' element={<Login setLoggedUser={setLoggedUser} />} />

        <Route
          path='/dashboard'
          element={
            <Dashboard
              loggedUser={loggedUser}
              setLoggedUser={setLoggedUser}
              dispatch={dispatch}
              cartLength={stateCart.cartLength}
            />
          }
        />

        <Route
          path='/dashboard/product-details/:ID'
          element={<ProductDetails />}
        />

        <Route
          path='/cart'
          element={<Cart stateCart={stateCart} dispatch={dispatch} />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App