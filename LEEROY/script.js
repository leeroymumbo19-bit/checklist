let products =
  JSON.parse(localStorage.getItem("products")) || [];

const form = document.getElementById("productForm");

const productList = document.getElementById("productList");

form.addEventListener("submit", function(event){

  event.preventDefault();

  const name =
    document.getElementById("productName").value;

  const price =
    document.getElementById("productPrice").value;

  const quantity =
    document.getElementById("productQuantity").value;

  const product = {
    name: name,
    price: price,
    quantity: quantity
  };

  products.push(product);
  localStorage.setItem(
  "products",
  JSON.stringify(products)
);

  displayProducts();

});function displayProducts(){

  productList.innerHTML = "";

  products.forEach(function(product){

    productList.innerHTML += `
      <tr>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.quantity}</td>
      </tr>
    `;

  });

}