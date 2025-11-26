import Navbar from "./Component/Navbar/Navbar"
import Home from "./Pages/Home/Home"
import Cart from "./Pages/Cart/Cart"

import { Routes, Route } from "react-router-dom";
import PlaceOrder from "./Pages/PlaceOrder";

const App = () => {
  return (
    <div className='app'>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/cart" element={<Cart />} />
         <Route path="/order" element={<PlaceOrder />} />
      </Routes>
    </div>
  )
}

export default App;
