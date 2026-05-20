/* ===================================
   PRODUTOS
=================================== */

const products = [

  {
    id: 1,
    name: "Notebook Gamer",
    price: 4500,
    image:
      "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 2,
    name: "Mouse Gamer",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 3,
    name: "Teclado Mecânico",
    price: 400,
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 4,
    name: "Monitor 144Hz",
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 5,
    name: "Headset RGB",
    price: 350,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 6,
    name: "Webcam Full HD",
    price: 280,
    image:
      "https://images.unsplash.com/photo-1623949556303-b0d17d198863?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 7,
    name: "SSD 1TB",
    price: 500,
    image:
      "https://t4.ftcdn.net/jpg/17/00/56/03/240_F_1700560360_mSMAgA2ZwjnSp7LEDp8CPHMIo1jQd11m.jpg"
  },

  {
    id: 8,
    name: "Cadeira Gamer",
    price: 1200,
    image:
      "https://t3.ftcdn.net/jpg/03/68/87/60/240_F_368876068_A58IHgADzbZIUCQp2wpo7oYPh9rvUuzU.jpg"
  },

  {
    id: 9,
    name: "Mousepad XXL",
    price: 90,
    image:
      "https://t3.ftcdn.net/jpg/13/64/32/66/240_F_1364326629_dtyimXJcToKstgWzha5mG0yuYIkTz1wS.jpg"
  },

  {
    id: 10,
    name: "Placa de video rtx 3060",
    price: 650,
    image:
      "https://t3.ftcdn.net/jpg/18/35/23/94/240_F_1835239474_Tu2tuiiggDWiMbmg04wnpZdsczeGFQsd.jpg"
  },

  {
    id: 11,
    name: "Microfone USB",
    price: 420,
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop"
  }

];

/* ===================================
   ELEMENTOS
=================================== */

const productList =
  document.getElementById("productList");

const cartItems =
  document.getElementById("cartItems");

const cartTotal =
  document.getElementById("cartTotal");

const tabButtons =
  document.querySelectorAll(".nav__button");

const tabs =
  document.querySelectorAll(".tab");

/* ===================================
   CARRINHO
=================================== */

let cart = [];

/* ===================================
   RENDERIZA PRODUTOS
=================================== */

function renderProducts() {

  productList.innerHTML = "";

  products.forEach(product => {

    const productCard =
      document.createElement("article");

    productCard.classList.add("product-card");

    productCard.innerHTML = `

      <img
        src="${product.image}"
        alt="${product.name}"
        class="product-card__image"
        loading="lazy"
      >

      <div class="product-card__content">

        <h3 class="product-card__title">
          ${product.name}
        </h3>

        <p class="product-card__price">
          R$ ${product.price}
        </p>

        <button
          class="product-card__button"
          data-id="${product.id}"
        >
          Adicionar ao Carrinho
        </button>

      </div>

    `;

    productList.appendChild(productCard);

  });

}

/* ===================================
   ADICIONAR AO CARRINHO
=================================== */

function addToCart(productId) {

  const product =
    products.find(
      item => item.id === productId
    );

  cart.push(product);

  renderCart();

}

/* ===================================
   RENDERIZA CARRINHO
=================================== */

function renderCart() {

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach(item => {

    total += item.price;

    const cartItem =
      document.createElement("article");

    cartItem.classList.add("cart-item");

    cartItem.innerHTML = `

      <h3 class="cart-item__title">
        ${item.name}
      </h3>

      <p class="cart-item__price">
        R$ ${item.price}
      </p>

    `;

    cartItems.appendChild(cartItem);

  });

  cartTotal.textContent =
    `R$ ${total}`;

}

/* ===================================
   EVENTO BOTÃO CARRINHO
=================================== */

document.addEventListener("click", event => {

  if (
    event.target.classList.contains(
      "product-card__button"
    )
  ) {

    const productId =
      Number(
        event.target.dataset.id
      );

    addToCart(productId);

  }

});

/* ===================================
   TABS
=================================== */

tabButtons.forEach(button => {

  button.addEventListener("click", () => {

    const target =
      button.dataset.tab;

    tabs.forEach(tab => {

      tab.classList.remove(
        "tab--active"
      );

    });

    tabButtons.forEach(btn => {

      btn.classList.remove(
        "nav__button--active"
      );

    });

    document
      .getElementById(target)
      .classList.add(
        "tab--active"
      );

    button.classList.add(
      "nav__button--active"
    );

  });

});

/* ===================================
   INICIALIZAÇÃO
=================================== */

renderProducts();