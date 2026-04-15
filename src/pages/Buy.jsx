import Header from "../components/Header";
import Footer from "../components/Footer";
import "./buy.css";

import { useContext, useState } from "react";
import { CartContext } from "../components/CartContext";
import { useNavigate } from "react-router-dom";

const Buy = () => {

const { cartItems } = useContext(CartContext);

const item = cartItems[cartItems.length-1];

const navigate = useNavigate();

const [qty,setQty] = useState(1);

/* SIZE SELECT */

const [selectedSize,setSelectedSize] = useState("");

if(!item){
return <h2 style={{padding:"100px"}}>No product selected</h2>;
}


/* TĂNG GIẢM SỐ LƯỢNG */

const increase = ()=>{
setQty(qty+1);
};

const decrease = ()=>{
if(qty>1) setQty(qty-1);
};

return (

<>

<Header/>

<div className="buy-page">

<div className="buy-container">

{/* LEFT IMAGE */}

<div className="buy-images">

<div className="thumbs">

<img src={item.img} alt="thumb"/>
<img src={item.img} alt="thumb"/>
<img src={item.img} alt="thumb"/>
<img src={item.img} alt="thumb"/>

</div>

<div className="main-img">
<img src={item.img} alt={item.name}/>
</div>

</div>


{/* RIGHT INFO */}

<div className="buy-info">

<h2>{item.name}</h2>

<div className="rating">
{"★".repeat(5)}
<span>(150 Reviews)</span>
<span className="stock">In Stock</span>
</div>

<h3 className="price">${item.price}</h3>

<p className="desc">
PlayStation 5 Controller Skin High quality vinyl with air
channel adhesive for easy bubble free install.
</p>


{/* SIZE */}

<div className="size">

<span>Size:</span>

<button
className={selectedSize==="XS" ? "size-btn active" : "size-btn"}
onClick={()=>setSelectedSize("XS")}
>
XS
</button>

<button
className={selectedSize==="S" ? "size-btn active" : "size-btn"}
onClick={()=>setSelectedSize("S")}
>
S
</button>

<button
className={selectedSize==="M" ? "size-btn active" : "size-btn"}
onClick={()=>setSelectedSize("M")}
>
M
</button>

<button
className={selectedSize==="L" ? "size-btn active" : "size-btn"}
onClick={()=>setSelectedSize("L")}
>
L
</button>

<button
className={selectedSize==="XL" ? "size-btn active" : "size-btn"}
onClick={()=>setSelectedSize("XL")}
>
XL
</button>

</div>


{/* QUANTITY */}

<div className="qty">

<button onClick={decrease}>-</button>

<span>{qty}</span>

<button onClick={increase}>+</button>

</div>


{/* BUTTON */}

<div className="buy-buttons">

<button
className="buy-now"
onClick={()=>navigate("/checkout")}
>
Buy Now
</button>

<button className="wishlist">
♡
</button>

</div>


</div>

</div>

</div>

<Footer/>

</>

);

};

export default Buy;