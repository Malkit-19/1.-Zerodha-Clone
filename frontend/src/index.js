import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import './index.css';

import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup';
import Login from './landing_page/signup/Login';
import AboutPage from './landing_page/about/AboutPage';
import PricingPage from './landing_page/pricing/PricingPage';
import ProductPage from './landing_page/products/ProductPage';
import SupportPage from './landing_page/support/SupportPage';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import Notfound from './landing_page/Notfound';





const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Navbar/>
  <Routes>
    <Route path="/" element={<HomePage></HomePage>}></Route>

    <Route path="/signup" element={<Signup></Signup>}></Route>

    <Route path="/login" element={<Login></Login>} />

    <Route path="/about" element={<AboutPage></AboutPage>}></Route>

    <Route path="/product" element={<ProductPage></ProductPage>}></Route>

    <Route path="/pricing" element={<PricingPage></PricingPage>}></Route>

    <Route path="/support" element={<SupportPage></SupportPage>}></Route>

    <Route path="/*" element={<Notfound></Notfound>}></Route>


  </Routes>
  <Footer/>
  </BrowserRouter>
);


