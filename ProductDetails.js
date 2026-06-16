import { products } from "../products.js";

export default (id) => {

const product = products.find(p => p.id == id);

return `
<div class="container">

<h1>${product.name}</h1>

<img src="${product.image}" width="300">

<h3>Price: $${product.price}</h3>

<a href="/products" data-link>
Back
</a>

</div>
`;
};