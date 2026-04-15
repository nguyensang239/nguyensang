import Header from "../components/Header";
import Footer from "../components/Footer";
import "./bank.css";

import { useContext } from "react";
import { CartContext } from "../components/CartContext";

import { useNavigate } from "react-router-dom"; // QUAN TRỌNG

const Bank = () => {

const { cartItems } = useContext(CartContext);

const navigate = useNavigate(); // QUAN TRỌNG

const subtotal = cartItems.reduce(
(total,item)=> total + item.price * item.qty,
0
);

return (

<>

<Header/>

<div className="checkout-page">

<div className="checkout-container">

<div className="billing">
<h2>Billing Details</h2>

<input placeholder="First Name*" />
<input placeholder="Company Name" />
<input placeholder="Street Address*" />
<input placeholder="Town/City*" />
<input placeholder="Phone Number*" />
<input placeholder="Email Address*" />

</div>


<div className="order">

{cartItems.map(item => (

<div className="order-product" key={item.id}>

<div className="order-left">
<img src={item.img} alt={item.name}/>
<span>{item.name}</span>
</div>

<span>${item.price * item.qty}</span>

</div>

))}

<div className="order-row"> <span>Subtotal:</span> <span>${subtotal}</span> </div> 
<div className="order-row"> <span>Shipping:</span>
 <span>Free</span> </div>
  <div className="order-row total">
     <span>Total:</span> 
     <span>${subtotal}</span> 
     </div> 
     <div className="payment"> 
        <label> <input type="radio" name="pay"/> Bank </label>
         <div className="cards"> 
            <img src="/img/visa.png"/> 
            <img src="/img/mastercard.png"/>
             <img src="/img/paypal.png"/>
              </div>
               <label> <input type="radio" name="pay" defaultChecked/> Cash on delivery </label> 
               </div>


<button
type="button"
className="order-btn"
onClick={() => navigate("/thankyou")}
>
Place Order
</button>

</div>

</div>

</div>

<Footer/>

</>

);

};

export default Bank;