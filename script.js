const WHATSAPP_NUMBER = "5547999999999";
const DELIVERY_FEE = 6;

const products = [
  {
    id: "akatsuki",
    name: "Akatsuki Burger",
    category: "burgers",
    price: 34.9,
    description: "Blend de 180g, cheddar duplo, bacon crocante, cebola roxa e molho secreto.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=85&w=900&auto=format&fit=crop",
    badge: "Mais pedido",
    tag: "180g",
    customizable: true,
  },
  {
    id: "saiyajin",
    name: "Super Saiyajin Bacon",
    category: "burgers",
    price: 39.9,
    description: "Burger de 180g, onion rings, cheddar cremoso, bacon e barbecue picante.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=85&w=900&auto=format&fit=crop",
    badge: "Picante",
    tag: "180g",
    customizable: true,
  },
  {
    id: "hokage",
    name: "Hokage Smash",
    category: "burgers",
    price: 29.9,
    description: "Dois smash burgers, queijo, cebola caramelizada, picles e molho da vila.",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?q=85&w=900&auto=format&fit=crop",
    badge: "Clássico",
    tag: "2 smash",
    customizable: true,
  },
  {
    id: "moon",
    name: "Moon Burger",
    category: "burgers",
    price: 42.9,
    description: "Pão brioche, blend artesanal, queijo empanado, bacon e barbecue oriental.",
    image: "https://images.unsplash.com/photo-1596662951482-0c4ba74a6df6?q=85&w=900&auto=format&fit=crop",
    badge: "Premium",
    tag: "Especial",
    customizable: true,
  },
  {
    id: "tanjiro",
    name: "Tanjiro Veggie",
    category: "burgers",
    price: 32.9,
    description: "Burger vegetal, queijo, rúcula, tomate, cebola roxa e maionese de ervas.",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?q=85&w=900&auto=format&fit=crop",
    badge: "Vegetariano",
    tag: "Veggie",
    customizable: false,
  },
  {
    id: "saiyajin-combo",
    name: "Combo Super Saiyajin",
    category: "combos",
    price: 49.7,
    description: "Super Saiyajin Bacon, batata com cheddar e uma bebida de 350ml.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=85&w=900&auto=format&fit=crop",
    badge: "Economize R$ 12",
    tag: "Combo",
    customizable: true,
  },
  {
    id: "hokage-combo",
    name: "Combo Vila da Folha",
    category: "combos",
    price: 43.9,
    description: "Hokage Smash, batata tradicional, refrigerante e molho extra.",
    image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?q=85&w=900&auto=format&fit=crop",
    badge: "Bom negócio",
    tag: "Combo",
    customizable: true,
  },
  {
    id: "chakra-cola",
    name: "Chakra Cola",
    category: "drinks",
    price: 7.9,
    description: "Refrigerante gelado de 350ml. Escolha o sabor no campo de observações.",
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?q=85&w=900&auto=format&fit=crop",
    badge: "",
    tag: "350ml",
    customizable: false,
  },
  {
    id: "jutsu-lemonade",
    name: "Jutsu Lemonade",
    category: "drinks",
    price: 11.9,
    description: "Limonada artesanal refrescante com limão siciliano e hortelã.",
    image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=85&w=900&auto=format&fit=crop",
    badge: "Artesanal",
    tag: "400ml",
    customizable: false,
  },
  {
    id: "sharingan-shake",
    name: "Sharingan Shake",
    category: "desserts",
    price: 18.9,
    description: "Milk-shake de morango com chantilly, calda vermelha e confeitos.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=85&w=900&auto=format&fit=crop",
    badge: "Novo",
    tag: "400ml",
    customizable: false,
  },
  {
    id: "anime-brownie",
    name: "Brownie no Jutsu",
    category: "desserts",
    price: 16.9,
    description: "Brownie de chocolate, sorvete de creme e calda quente.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=85&w=900&auto=format&fit=crop",
    badge: "",
    tag: "Sobremesa",
    customizable: false,
  },
];

const extras = [
  { name: "Bacon extra", price: 4.5 },
  { name: "Cheddar extra", price: 3.5 },
  { name: "Onion rings", price: 5 },
  { name: "Molho especial", price: 2.5 },
];

let cart = loadCart();
let activeCategory = "all";
let searchTerm = "";
let selectedProduct = null;
let modalQuantity = 1;
let toastTimer;

const elements = {
  header: document.getElementById("header"),
  menuToggle: document.getElementById("menuToggle"),
  navLinks: document.getElementById("navLinks"),
  menuGrid: document.getElementById("menuGrid"),
  emptyMenu: document.getElementById("emptyMenu"),
  menuSearch: document.getElementById("menuSearch"),
  menuFilters: document.getElementById("menuFilters"),
  cartTrigger: document.getElementById("cartTrigger"),
  heroCartButton: document.getElementById("heroCartButton"),
  cartDrawer: document.getElementById("cartDrawer"),
  drawerOverlay: document.getElementById("drawerOverlay"),
  closeCart: document.getElementById("closeCart"),
  cartItems: document.getElementById("cartItems"),
  cartEmpty: document.getElementById("cartEmpty"),
  cartSummary: document.getElementById("cartSummary"),
  cartCount: document.getElementById("cartCount"),
  cartSubtotal: document.getElementById("cartSubtotal"),
  deliveryFee: document.getElementById("deliveryFee"),
  cartTotal: document.getElementById("cartTotal"),
  deliveryType: document.getElementById("deliveryType"),
  checkoutButton: document.getElementById("checkoutButton"),
  emptyCartButton: document.getElementById("emptyCartButton"),
  productModal: document.getElementById("productModal"),
  customizeForm: document.getElementById("customizeForm"),
  modalProductImage: document.getElementById("modalProductImage"),
  modalProductName: document.getElementById("modalProductName"),
  modalProductDescription: document.getElementById("modalProductDescription"),
  meatPointField: document.getElementById("meatPointField"),
  extrasField: document.getElementById("extrasField"),
  extraOptions: document.getElementById("extraOptions"),
  itemNotes: document.getElementById("itemNotes"),
  modalQuantity: document.getElementById("modalQuantity"),
  modalTotal: document.getElementById("modalTotal"),
  toast: document.getElementById("toast"),
};

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("gusta-burguer-cart")) || [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("gusta-burguer-cart", JSON.stringify(cart));
}

function renderMenu() {
  const filteredProducts = products.filter((product) => {
    const categoryMatch = activeCategory === "all" || product.category === activeCategory;
    const normalizedSearch = searchTerm.toLocaleLowerCase("pt-BR");
    const searchMatch =
      product.name.toLocaleLowerCase("pt-BR").includes(normalizedSearch) ||
      product.description.toLocaleLowerCase("pt-BR").includes(normalizedSearch);

    return categoryMatch && searchMatch;
  });

  elements.menuGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="menu-card">
          <div class="menu-card-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
            ${product.badge ? `<span class="menu-badge">${product.badge}</span>` : ""}
            <button class="favorite-button" type="button" aria-label="Favoritar ${product.name}">
              <i class="fa-regular fa-heart"></i>
            </button>
          </div>
          <div class="menu-card-content">
            <div class="menu-card-top">
              <h3>${product.name}</h3>
              <span class="menu-card-price">${formatCurrency(product.price)}</span>
            </div>
            <p>${product.description}</p>
            <div class="menu-card-footer">
              <span class="menu-card-tag">
                <i class="fa-solid fa-fire"></i>
                ${product.tag}
              </span>
              <button class="add-product" type="button" data-product-id="${product.id}">
                <i class="fa-solid fa-plus"></i>
                Adicionar
              </button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  elements.emptyMenu.hidden = filteredProducts.length > 0;
}

function getCustomizationPrice() {
  return [...elements.extraOptions.querySelectorAll("input:checked")].reduce(
    (total, input) => total + Number(input.dataset.price),
    0
  );
}

function updateModalTotal() {
  if (!selectedProduct) return;
  const unitPrice = selectedProduct.price + getCustomizationPrice();
  elements.modalTotal.textContent = formatCurrency(unitPrice * modalQuantity);
  elements.modalQuantity.textContent = modalQuantity;
}

function openProductModal(productId) {
  selectedProduct = products.find((product) => product.id === productId);
  if (!selectedProduct) return;

  modalQuantity = 1;
  elements.customizeForm.reset();
  elements.itemNotes.value = "";
  elements.modalProductImage.src = selectedProduct.image;
  elements.modalProductImage.alt = selectedProduct.name;
  elements.modalProductName.textContent = selectedProduct.name;
  elements.modalProductDescription.textContent = selectedProduct.description;
  elements.meatPointField.hidden = !selectedProduct.customizable;
  elements.extrasField.hidden = !selectedProduct.customizable;
  elements.extraOptions.innerHTML = extras
    .map(
      (extra) => `
        <label>
          <input type="checkbox" value="${extra.name}" data-price="${extra.price}" />
          <span>${extra.name}<strong>+ ${formatCurrency(extra.price)}</strong></span>
        </label>
      `
    )
    .join("");

  updateModalTotal();
  elements.productModal.classList.add("active");
  elements.productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeProductModal() {
  elements.productModal.classList.remove("active");
  elements.productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  selectedProduct = null;
}

function addToCart(product, customization = {}) {
  const extrasPrice = (customization.extras || []).reduce(
    (total, extra) => total + extra.price,
    0
  );
  const unitPrice = product.price + extrasPrice;
  const signature = JSON.stringify({
    productId: product.id,
    meatPoint: customization.meatPoint || "",
    extras: customization.extras || [],
    notes: customization.notes || "",
  });
  const existingItem = cart.find((item) => item.signature === signature);

  if (existingItem) {
    existingItem.quantity += customization.quantity || 1;
  } else {
    cart.push({
      key: `${product.id}-${Date.now()}`,
      signature,
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice,
      quantity: customization.quantity || 1,
      meatPoint: customization.meatPoint || "",
      extras: customization.extras || [],
      notes: customization.notes || "",
    });
  }

  saveCart();
  renderCart();
  showToast(`${product.name} adicionado ao carrinho`);
}

function renderCart() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  );
  const delivery = elements.deliveryType.value === "delivery" ? DELIVERY_FEE : 0;

  elements.cartCount.textContent = totalItems;
  elements.cartEmpty.classList.toggle("active", cart.length === 0);
  elements.cartSummary.classList.toggle("hidden", cart.length === 0);
  elements.cartItems.hidden = cart.length === 0;
  elements.cartSubtotal.textContent = formatCurrency(subtotal);
  elements.deliveryFee.textContent = delivery ? formatCurrency(delivery) : "Grátis";
  elements.cartTotal.textContent = formatCurrency(subtotal + delivery);

  elements.cartItems.innerHTML = cart
    .map((item) => {
      const details = [
        item.meatPoint,
        ...item.extras.map((extra) => extra.name),
        item.notes ? `Obs.: ${item.notes}` : "",
      ]
        .filter(Boolean)
        .join(" • ");

      return `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <h3>${item.name}</h3>
            <span>${formatCurrency(item.unitPrice)}</span>
            ${details ? `<small title="${details}">${details}</small>` : ""}
            <div class="cart-item-actions">
              <button type="button" data-cart-action="decrease" data-key="${item.key}" aria-label="Diminuir">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-cart-action="increase" data-key="${item.key}" aria-label="Aumentar">+</button>
            </div>
          </div>
          <button class="remove-item" type="button" data-cart-action="remove" data-key="${item.key}" aria-label="Remover item">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </article>
      `;
    })
    .join("");
}

function updateCartItem(key, action) {
  const item = cart.find((cartItem) => cartItem.key === key);
  if (!item) return;

  if (action === "increase") item.quantity += 1;
  if (action === "decrease") item.quantity -= 1;
  if (action === "remove" || item.quantity <= 0) {
    cart = cart.filter((cartItem) => cartItem.key !== key);
  }

  saveCart();
  renderCart();
}

function openCart() {
  elements.cartDrawer.classList.add("active");
  elements.drawerOverlay.classList.add("active");
  elements.cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeCart() {
  elements.cartDrawer.classList.remove("active");
  elements.drawerOverlay.classList.remove("active");
  elements.cartDrawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function showToast(message) {
  elements.toast.querySelector("span").textContent = message;
  elements.toast.classList.add("active");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("active"), 2600);
}

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function checkout() {
  if (!cart.length) return;

  const subtotal = cart.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  );
  const isDelivery = elements.deliveryType.value === "delivery";
  const delivery = isDelivery ? DELIVERY_FEE : 0;
  const itemsText = cart
    .map((item, index) => {
      const details = [
        item.meatPoint,
        ...item.extras.map((extra) => extra.name),
        item.notes ? `Obs.: ${item.notes}` : "",
      ]
        .filter(Boolean)
        .join(", ");

      return `${index + 1}. ${item.quantity}x ${item.name} - ${formatCurrency(
        item.unitPrice * item.quantity
      )}${details ? `\n   ${details}` : ""}`;
    })
    .join("\n");

  const message = [
    "Olá, Gusta Burguer! Quero fazer este pedido:",
    "",
    itemsText,
    "",
    `Subtotal: ${formatCurrency(subtotal)}`,
    `Entrega: ${delivery ? formatCurrency(delivery) : "Retirada no local"}`,
    `Total: ${formatCurrency(subtotal + delivery)}`,
    "",
    isDelivery
      ? "Pode me informar o prazo? Enviarei meu endereço em seguida."
      : "Vou retirar no local. Pode me informar o prazo?",
  ].join("\n");

  openWhatsApp(message);
}

function closeMobileMenu() {
  elements.navLinks.classList.remove("active");
  elements.menuToggle.classList.remove("active");
  elements.menuToggle.setAttribute("aria-expanded", "false");
}

elements.menuToggle.addEventListener("click", () => {
  const willOpen = !elements.navLinks.classList.contains("active");
  elements.navLinks.classList.toggle("active", willOpen);
  elements.menuToggle.classList.toggle("active", willOpen);
  elements.menuToggle.setAttribute("aria-expanded", String(willOpen));
});

elements.navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMobileMenu();
});

window.addEventListener("scroll", () => {
  elements.header.classList.toggle("scrolled", window.scrollY > 30);
});

elements.menuFilters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;
  elements.menuFilters
    .querySelectorAll(".filter-btn")
    .forEach((filter) => filter.classList.toggle("active", filter === button));
  renderMenu();
});

elements.menuSearch.addEventListener("input", (event) => {
  searchTerm = event.target.value.trim();
  renderMenu();
});

elements.menuGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-product-id]");
  const favoriteButton = event.target.closest(".favorite-button");

  if (addButton) openProductModal(addButton.dataset.productId);
  if (favoriteButton) {
    favoriteButton.classList.toggle("active");
    favoriteButton.querySelector("i").classList.toggle("fa-regular");
    favoriteButton.querySelector("i").classList.toggle("fa-solid");
  }
});

document.querySelectorAll("[data-quick-add]").forEach((button) => {
  button.addEventListener("click", () => openProductModal(button.dataset.quickAdd));
});

elements.customizeForm.addEventListener("change", updateModalTotal);
elements.customizeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!selectedProduct) return;

  const selectedExtras = [...elements.extraOptions.querySelectorAll("input:checked")].map(
    (input) => ({
      name: input.value,
      price: Number(input.dataset.price),
    })
  );
  const meatPointInput = elements.customizeForm.querySelector(
    'input[name="meatPoint"]:checked'
  );

  addToCart(selectedProduct, {
    quantity: modalQuantity,
    meatPoint: selectedProduct.customizable ? meatPointInput?.value || "" : "",
    extras: selectedProduct.customizable ? selectedExtras : [],
    notes: elements.itemNotes.value.trim(),
  });
  closeProductModal();
});

document.getElementById("decreaseModalQuantity").addEventListener("click", () => {
  modalQuantity = Math.max(1, modalQuantity - 1);
  updateModalTotal();
});

document.getElementById("increaseModalQuantity").addEventListener("click", () => {
  modalQuantity += 1;
  updateModalTotal();
});

document.querySelectorAll("[data-close-modal]").forEach((button) => {
  button.addEventListener("click", closeProductModal);
});

elements.cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cart-action]");
  if (button) updateCartItem(button.dataset.key, button.dataset.cartAction);
});

[elements.cartTrigger, elements.heroCartButton].forEach((button) => {
  button.addEventListener("click", openCart);
});

elements.closeCart.addEventListener("click", closeCart);
elements.drawerOverlay.addEventListener("click", closeCart);
elements.deliveryType.addEventListener("change", renderCart);
elements.checkoutButton.addEventListener("click", checkout);
elements.emptyCartButton.addEventListener("click", () => {
  closeCart();
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
});

const generalWhatsappMessage =
  "Olá, Gusta Burguer! Gostaria de conhecer o cardápio e fazer um pedido.";

[
  document.getElementById("contactWhatsapp"),
  document.getElementById("floatingWhatsapp"),
  document.getElementById("footerWhatsapp"),
].forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(generalWhatsappMessage);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (elements.productModal.classList.contains("active")) closeProductModal();
  if (elements.cartDrawer.classList.contains("active")) closeCart();
  closeMobileMenu();
});

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((anchor) => {
        anchor.classList.toggle(
          "active",
          anchor.getAttribute("href") === `#${entry.target.id}`
        );
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

renderMenu();
renderCart();
