import Header from "../components/Header";
import Footer from "../components/Footer";
import "./Thankyou.css";

import { useNavigate } from "react-router-dom";

const ThankYou = () => {

const navigate = useNavigate();

return (

<>

<Header/>

<div className="thankyou-page">

<div className="thankyou-box">

<h1>🎉 Thank You for Your Order!</h1>

<p>
Your order has been placed successfully.
We appreciate your purchase and will process your order soon.
</p>

<p>
A confirmation email has been sent to your email address.
</p>

<div className="thankyou-buttons">

<button
className="shop-btn"
onClick={()=>navigate("/home")}
>
Continue Shopping
</button>

<button
className="view-cart-btn"
onClick={()=>navigate("/cart")}
>
View Cart
</button>

</div>

</div>

</div>

<Footer/>

</>

);

};

export default ThankYou;