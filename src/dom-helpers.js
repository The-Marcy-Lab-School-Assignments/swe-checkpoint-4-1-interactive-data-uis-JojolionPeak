const ul = document.querySelector(`#products-list`);
const productCount = document.querySelector(`#product-count`);
const productDetails = document.querySelector(`#product-details`);
const h2 = document.getElementById("product-title");
const pImg = document.getElementById("product-thumbnail");
const span = document.getElementById("product-price");
const rating = document.getElementById("product-rating");
const description = document.getElementById("product-description");

export const renderProducts = (products) => {
  ul.innerHTML = "";
  productCount.textContent = `${products.length}`;

  //return
  products.forEach((product) => {
    const li = document.createElement("li");
    const img = document.createElement("img");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");

    img.alt = product.title;
    img.src = product.thumbnail;
    h3.textContent = product.title;
    p.textContent = `$${product.price}`;

    li.append(img);
    li.append(h3);
    li.append(p);
    li.dataset.id = product.id;
    ul.append(li);
  });
};

export const renderProductDetails = (product) => {
  productDetails.classList.remove("hidden");
  h2.textContent = product.title;
  pImg.alt = product.title;
  pImg.src = product.thumbnail;
  span.textContent = product.price;
  description.textContent = product.description;
  rating.textContent = product.rating;
};
