import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from '../page/Home/Home';
import KayakingBooking from "../page/KayakingBooking/KayakingBooking"
import Checkout from "../page/Chechout/Checkout"
import Confirmation from "../page/Confermation/Confirmation"


const Routing = () => {
  return (
    <>
      <Routes>
        <Route Component={Home} path="/" element={<Home />}/>
         <Route Component={KayakingBooking} path="/KayakingBooking" element={<KayakingBooking />}/>
         <Route Component={Checkout} path="/Checkout" element={<Checkout />}/>
         <Route Component={Confirmation} path="/Confirmation" element={<Confirmation />}/>
         
      </Routes>
    </>
  );
};

export default Routing;
