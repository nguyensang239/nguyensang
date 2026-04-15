import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

const [cartItems, setCartItems] = useState([]);


/* ===== ADD TO CART ===== */

const addToCart = (product) => {

setCartItems(prev => {

const exist = prev.find(item => item.id === product.id);

if(exist){
return prev.map(item =>
item.id === product.id
? { ...item, qty: item.qty + 1 }
: item
);
}

return [...prev, { ...product, qty: 1 }];

});

};


/* ===== TĂNG SỐ LƯỢNG ===== */

const increaseQty = (id) => {

setCartItems(prev =>
prev.map(item =>
item.id === id
? { ...item, qty: item.qty + 1 }
: item
)
);

};


/* ===== GIẢM SỐ LƯỢNG ===== */

const decreaseQty = (id) => {

setCartItems(prev =>
prev.map(item =>
item.id === id && item.qty > 1
? { ...item, qty: item.qty - 1 }
: item
)
);

};


/* ===== XÓA 1 SẢN PHẨM ===== */

const removeItem = (id) => {

setCartItems(prev =>
prev.filter(item => item.id !== id)
);

};


/* ===== XÓA TOÀN BỘ CART ===== */

const clearCart = () => {

setCartItems([]);

};


return (

<CartContext.Provider
value={{
cartItems,
addToCart,
increaseQty,
decreaseQty,
removeItem,
clearCart
}}
>

{children}

</CartContext.Provider>

);

};