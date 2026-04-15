import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Header.css";

const Header = () => {

const navigate = useNavigate();

const [showMenu,setShowMenu] = useState(false);

/* TOGGLE USER MENU */

const toggleMenu = ()=>{
setShowMenu(!showMenu);
};

/* LOGOUT */

const logout = ()=>{
localStorage.removeItem("isLogin");
navigate("/");
};

return (

<header className="header">

{/* LOGO */}

<div
className="logo"
onClick={()=>navigate("/home")}
>
Exclusive
</div>


{/* MENU */}

<nav className="nav">

<a
className="active"
onClick={()=>navigate("/home")}
>
Home
</a>

<a>Contact</a>

<a>About</a>

<a onClick={()=>navigate("/signup")}>
Sign Up
</a>

</nav>


{/* RIGHT */}

<div className="header-right">

{/* SEARCH */}

<div className="search">

<input placeholder="What are you looking for?" />

<span>🔍</span>

</div>


{/* ICONS */}

<div className="icons">

<span className="heart">♡</span>

{/* CART ICON */}

<span
className="cart"
onClick={()=>navigate("/shopping")}
>
🛒
</span>

{/* USER */}

<span
className="user"
onClick={toggleMenu}
>
👤
</span>


{/* DROPDOWN */}

{showMenu && (

<div className="user-menu">

<div>Manage My Account</div>

<div onClick={()=>navigate("/shopping")}>
My Order
</div>

<div>My Cancellations</div>

<div>My Reviews</div>

<div
className="logout"
onClick={logout}
>
Logout
</div>

</div>

)}

</div>

</div>

</header>

);

};

export default Header;