import Home from "./views/Home.js";
import Products from "./views/Products.js";
import ProductDetails from "./views/ProductDetails.js";

const app = document.querySelector("#app");

export const router = () => {

const path = window.location.pathname;

if(path === "/"){
app.innerHTML = Home();
}

else if(path === "/products"){
app.innerHTML = Products();
}

else if(path.startsWith("/product/")){
const id = path.split("/")[2];
app.innerHTML = ProductDetails(id);
}
};