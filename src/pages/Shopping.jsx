import Header from "../components/Header";
import Footer from "../components/Footer";
import "./shopping.css";

import { useContext } from "react";
import { CartContext } from "../components/CartContext";

const Shopping = () => {

const { cartItems } = useContext(CartContext);

return (
<>
<Header/>

<div className="shopping-page">

<h2>Your Orders</h2>

{cartItems.length === 0 ? (
<p className="empty">No products purchased yet</p>
) : (

<div className="order-list">

{cartItems.map(item => (

<div className="order-card" key={item.id}>

<img src={item.img} alt={item.name}/>

<div className="order-info">

<h3>{item.name}</h3>

<p>Price: ${item.price}</p>

<p>Quantity: {item.qty}</p>

<p>Total: ${item.price * item.qty}</p>

</div>

</div>

))}

</div>

)}

</div>

<Footer/>
</>
);

};

export default Shopping;