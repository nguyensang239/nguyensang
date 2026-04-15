import Header from "../components/Header";
import Footer from "../components/Footer";
import "./cart.css";

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../components/CartContext";

const Cart = () => {

const { cartItems, increaseQty, decreaseQty, clearCart } = useContext(CartContext);

const navigate = useNavigate();

const subtotal = cartItems.reduce(
(total,item)=> total + item.price * item.qty,
0
);

const handleUpdateCart = () => {

clearCart();

alert("Cart Updated");

};

return (

<>

<Header/>

<div className="cart-page">

{/* Breadcrumb */}

<div className="breadcrumb">
Home / Cart
</div>

{/* Table */}

<div className="cart-table">

<div className="cart-head">
<p>Product</p>
<p>Price</p>
<p>Quantity</p>
<p>Subtotal</p>
</div>


{cartItems.map(item => (

<div className="cart-row" key={item.id}>

<div className="cart-product">

<img src={item.img} alt={item.name}/>

<span>{item.name}</span>

</div>

<p>${item.price}</p>


<div className="cart-qty">

<button onClick={()=>decreaseQty(item.id)}>-</button>

<span>{item.qty}</span>

<button onClick={()=>increaseQty(item.id)}>+</button>

</div>

<p>${item.price * item.qty}</p>

</div>

))}

</div>


{/* Buttons */}

<div className="cart-actions">

<button
className="return-shop"
onClick={()=>navigate("/wishlist")}
>
Return To Shop
</button>

<button
className="update-cart"
onClick={handleUpdateCart}
>
Update Cart
</button>

</div>


{/* Bottom section */}

<div className="cart-bottom">

<div className="coupon">

<input placeholder="Coupon Code"/>

<button className="cart-coupon-btn">
Apply Coupon
</button>

</div>


<div className="cart-total">

<h3>Cart Total</h3>

<div className="total-row">
<span>Subtotal:</span>
<span>${subtotal}</span>
</div>

<div className="total-row">
<span>Shipping:</span>
<span>Free</span>
</div>

<div className="total-row">
<span>Total:</span>
<span>${subtotal}</span>
</div>



<button
className="checkout-btn"
onClick={()=>navigate("/checkout")}
>
Procces to checkout
</button>

</div>

</div>

</div>

<Footer/>

</>

);

};

export default Cart;