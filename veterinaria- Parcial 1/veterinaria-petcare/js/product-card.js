class ProductCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });

    this.shadowRoot.innerHTML = `
      <style>
        .card {
          border: 1px solid #ddd;
          border-radius: 10px;
          padding: 10px;
          margin: 10px;
          text-align: center;
          box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }
        img {
          width: 100px;
          height: 100px;
          object-fit: cover;
        }
        h3 { color: #00796b; }
        .price { font-weight: bold; color: #e65100; }
      </style>
      <div class="card">
        <img>
        <h3></h3>
        <p class="description"></p>
        <p class="price"></p>
      </div>
    `;
  }

  connectedCallback() {
    this.shadowRoot.querySelector("img").src = this.getAttribute("image");
    this.shadowRoot.querySelector("h3").textContent = this.getAttribute("name");
    this.shadowRoot.querySelector(".description").textContent = this.getAttribute("description");
    this.shadowRoot.querySelector(".price").textContent = `$${this.getAttribute("price")}`;
  }
}

customElements.define("product-card", ProductCard);
