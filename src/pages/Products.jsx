import "./Products.css";
import { useNavigate } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Breed Dry Dog Food",
    img: "/img/dog.jpg",
    price: "$100",
    rating: "⭐⭐⭐⭐",
    reviews: 35,
  },
  {
    id: 2,
    name: "CANON EOS DSLR Camera",
    img: "/img/camera.jpg",
    price: "$360",
    rating: "⭐⭐⭐⭐⭐",
    reviews: 95,
  },
  {
    id: 3,
    name: "ASUS FHD Gaming Laptop",
    img: "/img/laptop.png",
    price: "$700",
    rating: "⭐⭐⭐⭐",
    reviews: 325,
  },
  {
    id: 4,
    name: "Curology Product Set",
    img: "/img/cream.png",
    price: "$500",
    rating: "⭐⭐⭐⭐",
    reviews: 145,
  },
  {
    id: 5,
    name: "Kids Electric Car",
    img: "/img/car.png",
    price: "$960",
    rating: "⭐⭐⭐⭐",
    reviews: 65,
  },
  {
    id: 6,
    name: "Soccer Cleats",
    img: "/img/shoes.png",
    price: "$1160",
    rating: "⭐⭐⭐⭐⭐",
    reviews: 35,
  },
  {
    id: 7,
    name: "USB Gamepad",
    img: "/img/gamepad.png",
    price: "$660",
    rating: "⭐⭐⭐⭐",
    reviews: 55,
  },
  {
    id: 8,
    name: "Quilted Jacket",
    img: "/img/jacket.png",
    price: "$660",
    rating: "⭐⭐⭐⭐",
    reviews: 65,
  },
];

const Products = () => {

  const navigate = useNavigate();

  const goToWishlist = () => {
    navigate("/wishlist");
  };

  return (
    <div className="products-container">

      {/* TITLE */}
      <div className="products-header">
        <span className="small-title">Our Products</span>
        <h2>Explore Our Products</h2>
      </div>

      {/* PRODUCT GRID */}
      <div className="products-grid">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.img} alt={item.name} />

            <h4>{item.name}</h4>

            <div className="price">{item.price}</div>

            <div className="rating">
              {item.rating} <span>({item.reviews})</span>
            </div>
          </div>
        ))}
      </div>

      {/* VIEW ALL BUTTON */}
      <div className="view-btn">
        <button onClick={goToWishlist}>
          View All Products
        </button>
      </div>

      {/* NEW ARRIVAL */}
      <div className="arrival-header">
        <span className="small-title">Featured</span>
        <h2>New Arrival</h2>
      </div>

      <div className="arrival-grid">

        <div className="arrival-big">
          <img src="/img/playstation.png" />
          <div className="arrival-text">
            <h3>PlayStation 5</h3>
            <p>Black and White version of the PS5</p>
            <span>Shop Now</span>
          </div>
        </div>

        <div className="arrival-right">

          <div className="arrival-small">
            <img src="/img/women.png" />
            <div className="arrival-text">
              <h3>Women's Collections</h3>
              <p>Featured woman collections that give you another vibe.</p>
              <span>Shop Now</span>
            </div>
          </div>

          <div className="arrival-mini">
            <img src="/img/speaker.png" />
            <span>Speakers</span>
            <span>Amazon wireless speakers</span>
            <span>Shop Now</span>
          </div>

          <div className="arrival-mini">
            <img src="/img/perfume.png" />
            <span>Perfume</span>
            <span>GUCCI INTENSE OUD EDP</span>
            <span>Shop Now</span>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Products;