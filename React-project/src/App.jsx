
import './App.css'

import Product from "./components/Product"
import Recipies from './components/Recipies'
import Home from './components/Home'
import Header from './components/Header'
import Register from './components/Register'
import Login from './components/Login'
import Gallery from "./components/Gallery"
import Photos from "./component/Photos"
import Users from './Users'

import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {
    return (
        <BrowserRouter>
            <Header />

            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/home' element={<Home />} />
                <Route path='/register' element={<Register />} />
                <Route path='/recipies' element={<Recipies />} />
                <Route path='/gallery' element={<Gallery />} />
                <Route path='/product' element={<Product />} />
                <Route path='/login' element={<Login />} />
                <Route path='/photos' element={<Photos />} />
                <Route path='/users' element={<Users />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
