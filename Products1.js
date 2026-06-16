import { products } from "../products.js";

export default () => `
<div class="container">
<h1>Products</h1>

<div class="products">

${products.map(product => `
<div class="card">
<img src="${product.image}">
<h3>${product.name}</h3>
<p>$${product.price}</p>

<a href="/product/${product.id}" data-link>
View Details
</a>

</div>
`).join("")}

</div>

</div>
`;