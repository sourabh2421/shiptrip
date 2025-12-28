import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar'
import Herosection from './components/Herosection'
import Banner from './components/Banner'
import OptionCard from './components/OptionCard.jsx'
import Footer from './components/Footer.jsx'
import Mens from './innercomponents/Mens.jsx'
import Women from './components/Women.jsx'
import About from './components/About.jsx'
import Kids from './innercomponents/Kids.jsx'
import Footwear from './innercomponents/Footwear.jsx'
import Accessories from './innercomponents/Accessories.jsx'
import SummerCollection from './innercomponents/SummerCollection.jsx'
import MyAccount from './innercomponents/MyAccount.jsx'
import OrderHistory from './innercomponents/OrderHistory.jsx'
import Wishlist from './innercomponents/Wishlist.jsx'
import Settings from './innercomponents/Settings.jsx'
import Cart from './innercomponents/Cart.jsx'
import Notifications from './innercomponents/Notifications.jsx'

const App = () => { 
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route 
             path="/" 
             element={
            <>
              <Herosection />
              <Banner />
              <div id="categories">
                <OptionCard />
              </div>
            </>
          }
          />
          <Route path="/men" element={<Mens />} />
          <Route path="/women" element={<Women />} />
          <Route path="/about" element={<About />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/footwear" element={<Footwear />} />
          <Route path="/accessories" element={<Accessories />} />
          <Route path="/summer" element={<SummerCollection />} />
          <Route path="/account" element={<MyAccount />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
};

export default App;
