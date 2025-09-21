import React, { useState } from "react";
import { AppContext } from "../context/context";
import About from "./About";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Counter from "./Counter";
import Counter2 from "./Counter2";
import Atlas from "./Atlas";
import Pixa from "./pixa/Pixa";
import Vip from "./VIP/vip";

export default function AppRoutes() {
  const [number, setNumber] = useState(33);
  const [coins, setCoins] = useState(6);
  const [counter, setCounter] = useState(0);

  return (
    <BrowserRouter>
      <AppContext.Provider
        value={{
          val: "first",
          number,
          setNumber,
          coins,
          setCoins,
          counter,
          setCounter,
        }}
      >
        <header className="p-2 container-fluid bg-info">
          <div>
            Coins:
            {coins}
          </div>
          <Link to="/">Home</Link> |<Link to="/about">About</Link> |
          <Link to="/counter">Counter</Link> |
          <Link to="/counter2">Counter2</Link> | 
          <Link to="/atlas">Atlas</Link> |
          <Link to="/pixa">Pixa</Link> |
          <Link to="/vip">VIP</Link>
        </header>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/counter2" element={<Counter2 />} />
          <Route path="/atlas" element={<Atlas />} />
          <Route path="/pixa" element={<Pixa />} />
          <Route path="/vip" element={<Vip />} />
        </Routes>
      </AppContext.Provider>
      <footer className="p-2 container-fluid bg-danger">footer</footer>
    </BrowserRouter>
  );
}
