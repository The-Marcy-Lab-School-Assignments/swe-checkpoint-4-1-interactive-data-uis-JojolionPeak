export const fetchData = (url) => {};

export const getProducts = () => {
  return fetch("https://dummyjson.com/products")
    .then((rs) => {
      if (!rs.ok) {
        throw new Error(`Couldn't fetch data!`);
      }
      return rs.json();
    })
    .then((data) => {
      console.log(data.products);
      return { data: data.products, error: null };
    })
    .catch((error) => {
      const errorObj = {
        data: null,
        error: error,
      };
      console.log(errorObj);
      return errorObj;
    });
};
getProducts();

export const getProductById = (id) => {
  return fetch(`https://dummyjson.com/products/${id}`)
    .then((rs) => {
      if (!rs.ok) {
        throw new Error(`Couldn't fetch product data!`);
      }
      return rs.json();
    })
    .then((data) => {
      console.log(data);
      return { data: data, error: null };
    })
    .catch((error) => {
      const errorObj = {
        data: null,
        error: error,
      };
      console.log(errorObj);
      return errorObj;
    });
};
getProductById(3);

export const searchProducts = async (query) => {
  try {
    let rs = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    if (!rs.ok) {
      throw new Error("No results found.");
    }
    const data = await rs.json();
    return { data: data.products, error: null };
  } catch (error) {
    const errorObj = {
      data: null,
      error: error,
    };
    console.log(errorObj);
    return errorObj;
  }
};
