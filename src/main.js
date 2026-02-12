import { getProductById } from "./fetch-helpers.js";
import { getProducts } from "./fetch-helpers.js";
import { renderProducts } from "./dom-helpers.js";
import { renderProductDetails } from "./dom-helpers.js";
import { searchProducts } from "./fetch-helpers.js";
const ul = document.querySelector(`#products-list`);
const form = document.querySelector(`#search-form`);
const errorText = document.getElementById(`error-message`);

getProducts().then((response) => {
  if (response.data === null) {
    errorText.textContent = error;
    return;
  }
  renderProducts(response.data);
});

ul.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  getProductById(li.dataset.id).then((response) => {
    if (response.data === null) {
      errorText.textContent = response.error;
    } else {
      renderProductDetails(response.data);
    }
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = form.elements.query.value;
  const result = await searchProducts(query);
  if (result.error) {
    errorText.textContent = "Failed to find results";
  } else {
    errorText.textContent = "";
    renderProducts(result.data);
    form.reset();
  }
});
