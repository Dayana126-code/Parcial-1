fetch("data/products.json")
  .then(res => res.json())
  .then(data => {
    const template = document.getElementById("product-template");
    const container = document.getElementById("products");

    data.forEach(prod => {
      const clone = template.content.cloneNode(true);
      clone.querySelector("img").src = prod.image;
      clone.querySelector("h3").textContent = prod.name;
      clone.querySelector(".description").textContent = prod.description;
      clone.querySelector(".price").textContent = `$${prod.price}`;
      container.appendChild(clone);
    });

    const wcContainer = document.getElementById("products-wc");
    data.forEach(prod => {
      const card = document.createElement("product-card");
      card.setAttribute("name", prod.name);
      card.setAttribute("price", prod.price);
      card.setAttribute("description", prod.description);
      card.setAttribute("image", prod.image);
      wcContainer.appendChild(card);
    });
  });
