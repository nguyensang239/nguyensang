import "./Wishlist.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../components/CartContext";

const wishlistProducts = [
{
id:1,
name:"Gucci duffle bag",
img:"/img/bag.png",
price:960,
oldPrice:1160
},
{
id:2,
name:"RGB liquid CPU Cooler",
img:"/img/cooler.png",
price:1960
},
{
id:3,
name:"GP11 Shooter USB Gamepad",
img:"/img/blackgame.png",
price:550
},
{
id:4,
name:"Quilted Satin Jacket",
img:"/img/jacket.png",
price:750
}
];

const recommendProducts = [
{
id:1,
name:"ASUS FHD Gaming Laptop",
img:"/img/laptop.png",
price:960,
oldPrice:1160,
rating:5,
reviews:65
},
{
id:2,
name:"IPS LCD Gaming Monitor",
img:"/img/computer.png",
price:1160,
rating:5,
reviews:65
},
{
id:3,
name:"HAVIT HV-G92 Gamepad",
img:"/img/gamepad.png",
price:560,
rating:5,
reviews:65
},
{
id:4,
name:"AK-900 Wired Keyboard",
img:"/img/keyboard.png",
price:200,
rating:5,
reviews:65
}
];

const Wishlist = () => {

const { addToCart } = useContext(CartContext);
const navigate = useNavigate();

const handleAddToCart = (item) => {

addToCart(item);

navigate("/cart");

};

return(
<>
<Header/>

<div className="wishlist-container">

<div className="wishlist-header">
<h2>Wishlist (4)</h2>
<button>Move All To Bag</button>
</div>

<div className="wishlist-grid">

{wishlistProducts.map(item=>(

<div className="product-card" key={item.id}>

<div className="product-img">

<img src={item.img} alt={item.name}/>

<button
className="add-cart"
onClick={()=>handleAddToCart(item)}
>
Add To Cart
</button>

</div>

<h4>{item.name}</h4>

<div className="price">
<span className="new">${item.price}</span>
{item.oldPrice && <span className="old">${item.oldPrice}</span>}
</div>

</div>

))}

</div>


<div className="recommend-header">

<div className="title">
<span className="dot"></span>
<h3>Just For You</h3>
</div>

<button>See All</button>

</div>


<div className="wishlist-grid">

{recommendProducts.map(item=>(

<div className="product-card" key={item.id}>

<div className="product-img">

<img src={item.img} alt={item.name}/>

<button
className="add-cart"
onClick={()=>handleAddToCart(item)}
>
Add To Cart
</button>

</div>

<h4>{item.name}</h4>

<div className="price">
<span className="new">${item.price}</span>
{item.oldPrice && <span className="old">${item.oldPrice}</span>}
</div>

<div className="rating">
{"★".repeat(item.rating)}
<span> ({item.reviews})</span>
</div>

</div>

))}

</div>

</div>

<Footer/>
</>
)
}

export default Wishlist;