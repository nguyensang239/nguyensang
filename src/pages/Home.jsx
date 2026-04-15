import "./Home.css";
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../components/CartContext"; // thêm dòng này

const products = [
{
id:1,
name:"HAVIT HV-G92 Gamepad",
img:"/img/gamepad.png",
discount:"-40%",
price:120,
oldPrice:160,
rating:5,
reviews:88
},
{
id:2,
name:"AK-900 Wired Keyboard",
img:"/img/keyboard.png",
discount:"-35%",
price:960,
oldPrice:1160,
rating:4,
reviews:75
},
{
id:3,
name:"IPS LCD Gaming Monitor",
img:"/img/monitor.png",
discount:"-30%",
price:370,
oldPrice:400,
rating:5,
reviews:99
},
{
id:4,
name:"S-Series Comfort Chair",
img:"/img/chair.png",
discount:"-25%",
price:375,
oldPrice:400,
rating:4,
reviews:99
}
];

const bestSellingProducts = [
{
id:5,
name:"The north coat",
img:"/img/coat.png",
price:260,
oldPrice:360,
rating:5,
reviews:65
},
{
id:6,
name:"Gucci duffle bag",
img:"/img/bag.png",
price:960,
oldPrice:1160,
rating:4,
reviews:65
},
{
id:7,
name:"RGB liquid CPU Cooler",
img:"/img/cooler.png",
price:160,
oldPrice:170,
rating:5,
reviews:65
},
{
id:8,
name:"Small BookSelf",
img:"/img/bookshelf.png",
price:360,
rating:5,
reviews:65
}
];

const Home = () => {

const navigate = useNavigate();
const { addToCart } = useContext(CartContext); // lấy hàm addToCart

const goToIphone = () => {
navigate("/iphone");
};

const targetTime = new Date().getTime() + 3*24*60*60*1000;

const [timeLeft,setTimeLeft] = useState({
days:"00",
hours:"00",
minutes:"00",
seconds:"00"
});

useEffect(()=>{

const timer = setInterval(()=>{

const now = new Date().getTime();
const distance = targetTime - now;

if(distance<=0){
clearInterval(timer);
return;
}

setTimeLeft({
days:String(Math.floor(distance/(1000*60*60*24))).padStart(2,"0"),
hours:String(Math.floor((distance/(1000*60*60))%24)).padStart(2,"0"),
minutes:String(Math.floor((distance/(1000*60))%60)).padStart(2,"0"),
seconds:String(Math.floor((distance/1000)%60)).padStart(2,"0")
});

},1000);

return ()=>clearInterval(timer);

},[]);

return (

<div className="home-container">

{/* SIDEBAR */}

<aside className="sidebar">

<ul>
<li>Woman’s Fashion</li>
<li>Men’s Fashion</li>
<li>Electronics</li>
<li>Home & Lifestyle</li>
<li>Medicine</li>
<li>Sports & Outdoor</li>
<li>Baby’s & Toys</li>
<li>Groceries & Pets</li>
<li>Health & Beauty</li>
</ul>

</aside>

<main className="main-content">

{/* HERO */}

<div className="banner">

<div className="banner-text">

<span>iPhone 14 Series</span>

<h1>
Up to 10% <br/> off Voucher
</h1>

<button>Shop Now →</button>

</div>

<img src="/img/iphone.png" alt="iphone"/>

</div>


{/* FLASH SALE */}

<section className="flash-sale">

<div className="flash-header">

<div>
<span className="today">Today's</span>
<h2>Flash Sales</h2>
</div>

<div className="countdown">

<div><span>Days</span><b>{timeLeft.days}</b></div>
<div><span>Hours</span><b>{timeLeft.hours}</b></div>
<div><span>Minutes</span><b>{timeLeft.minutes}</b></div>
<div><span>Seconds</span><b>{timeLeft.seconds}</b></div>

</div>

</div>


<div className="product-list">

{products.map(item=>(

<div className="product-card" key={item.id}>

<span className="discount">{item.discount}</span>

<div className="product-img">

<img src={item.img} alt={item.name}/>

<button
className="add-cart"
onClick={()=>{
addToCart(item);      // lưu sản phẩm
navigate("/buy");     // chuyển sang trang Buy
}}
>
Add To Cart
</button>

</div>

<h4>{item.name}</h4>

<div className="price">
<span className="new">${item.price}</span>
<span className="old">${item.oldPrice}</span>
</div>

<div className="rating">
{"★".repeat(item.rating)}
<span> ({item.reviews})</span>
</div>

</div>

))}

</div>

<button className="view-all">View All Products</button>

</section>


{/* CATEGORY */}

<section className="categories">

<h2>Browse By Category</h2>

<div className="category-list">

<div className="category-item" onClick={goToIphone}>
<img src="/img/iphone17.png" alt="iphone"/>
<p>Phones</p>
</div>

<div className="category-item">
<img src="/img/computer.png" alt="computer"/>
<p>Computers</p>
</div>

<div className="category-item">
<img src="/img/smartwatch.png" alt="watch"/>
<p>SmartWatch</p>
</div>

<div className="category-item">
<img src="/img/camera.jpg" alt="camera"/>
<p>Camera</p>
</div>

<div className="category-item">
<img src="/img/headphone.png" alt="headphone"/>
<p>HeadPhones</p>
</div>

<div className="category-item">
<img src="/img/gamepad.png" alt="gaming"/>
<p>Gaming</p>
</div>

</div>

</section>


{/* BEST SELLING */}

<section className="best-selling">

<div className="best-header">

<div>
<span className="today">This Month</span>
<h2>Best Selling Products</h2>
</div>

<button className="best-view">View All</button>

</div>

<div className="best-list">

{bestSellingProducts.map(item=>(

<div className="product-card" key={item.id}>

<div className="product-img">

<img src={item.img} alt={item.name}/>

<button
className="hover-cart"
onClick={()=>{
addToCart(item);
navigate("/buy");
}}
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

</section>

</main>

</div>

);

};

export default Home;