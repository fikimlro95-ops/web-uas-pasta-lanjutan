
let cart = [];
const cartContainer = document.querySelector('.shopping-cart');

document.querySelectorAll('.product-icons a:first-child').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.preventDefault();

    const card = this.closest('.product-card');
    const id = card.dataset.id;
    const product = products[id];

    cart.push(product);
    renderCart();
  });
});

function renderCart() {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <p style="text-align:center;margin-top:2rem;color:#666;">
        Keranjang masih kosong
      </p>
    `;
    return;
  }

  let total = 0;

  cart.forEach((item, index) => {
    total += parseInt(item.price.replace(/\D/g, ""));

    cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div class="item-detail">
          <h3>${item.title}</h3>
          <div class="item-price">${item.price}</div>
        </div>
        <i data-feather="trash-2" class="remove-item" onclick="removeCartItem(${index})"></i>
      </div>
    `;
  });

  cartContainer.innerHTML += `
    <div class="cart-summary">
      <p id="cart-total">Total: IDR ${total}K</p>
      <a href="#" id="checkout-btn" class="checkout-btn">Checkout</a>
    </div>
  `;

  document.getElementById("checkout-btn").onclick = function (e) {
    e.preventDefault();
    alert("Pesanan Anda sedang diproses");
    cart = [];
    renderCart();
  };

  feather.replace();
}

window.removeCartItem = function (index) {
  cart.splice(index, 1);
  renderCart();
};

const products = {
  1: {
    title: "Lumina",
    img: "img/products/Picsart_25-12-22_02-10-42-952.jpg",
    desc: "Saus tomat klasik Italia berbahan tomat segar matang sempurna. Rasa asam-manis alami tanpa tambahan bahan sintetis, ideal untuk berbagai olahan pasta dan pizza.",
    price: "IDR 100K",
    
  },
  2: {
    title: "Pasta",
    img: "img/products/Picsart_25-12-22_02-11-28-541.jpg",
    desc: "Pasta fusilli klasik dengan bentuk spiral khas, dibuat dari gandum berkualitas tinggi. Sangat cocok dipadukan dengan saus tomat, pesto, maupun saus krim.",
    price: "IDR 250K",
    oldPrice: "IDR 210K"
  },
  3: {
    title: "Saus Tomato",
    img: "img/products/Picsart_25-12-22_02-12-07-395.jpg",
    desc: "Saus tomat dengan campuran jamur segar, dimasak perlahan untuk menghasilkan rasa gurih alami. Tekstur lembut dan aroma khas Italia membuat pasta terasa lebih kaya rasa.",
    price: "IDR 300k",
    oldPrice: "IDR 250K"
  },
  
  4: {
    title: "Pasta premium",
    img: "img/products/Picsart_25-12-22_02-12-53-329.jpg",
    desc: "Pasta kering berkualitas tinggi yang dibuat dari durum wheat pilihan. Tekstur spiral sempurna mampu menyerap saus dengan maksimal, menghasilkan rasa yang lebih menyatu di setiap gigitan.",
    price: "IDR 150K",
    oldPrice: "IDR 105K"
  },

  5: {
    title: "Anmara",
    img: "img/products/Picsart_25-12-22_02-13-38-265.jpg",
    desc: "Paket pasta kering premium yang dipadukan dengan saus tomat autentik khas Italia. Terbuat dari bahan alami tanpa pengawet, menghadirkan rasa segar dan seimbang untuk hidangan pasta rumahan maupun profesional.",
    price: "IDR 50K",
    oldPrice: "IDR 100K"
  },

  6: {
    title: "Suimin",
    img: "img/products/Picsart_25-12-22_02-14-07-772.jpg",
    desc: "Mie instan cup dengan cita rasa pedas menggugah selera. Tekstur mie kenyal dengan kuah pedas khas Asia, cocok untuk kamu yang ingin makanan praktis namun tetap bold rasanya.",
    price: "IDR 100K",
    oldPrice: "IDR 150K"
  }
};

// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector('.navbar-nav');
// ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
  navbarNav.classList.toggle('active');
};

// Toggle class active untuk search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
  searchForm.classList.toggle('active');
  searchBox.focus();
  e.preventDefault();
};

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector('.shopping-cart');
document.querySelector('#shopping-cart-button').onclick = (e) => {
  shoppingCart.classList.toggle('active');
  e.preventDefault();
};

// Klik di luar elemen
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click', function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove('active');
  }

  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove('active');
  }

  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove('active');
  }
});

// Modal Box
const itemDetailModal = document.querySelector('#item-detail-modal');
const itemDetailButtons = document.querySelectorAll('.item-detail-button');

itemDetailButtons.forEach((btn) => {
  btn.onclick = (e) => {
    itemDetailModal.style.display = 'flex';
    e.preventDefault();
  };
});

// klik tombol close modal
document.querySelector('.modal .close-icon').onclick = (e) => {
  itemDetailModal.style.display = 'none';
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = 'none';
  }
};

document.querySelectorAll('.item-detail-button').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.preventDefault();

    const card = this.closest('.product-card');
    const id = card.dataset.id;
    const product = products[id];

    document.getElementById('modal-img').src = product.img;
    document.getElementById('modal-title').innerText = product.title;
    document.getElementById('modal-desc').innerText = product.desc;
    document.getElementById('modal-price').innerHTML =
      `${product.price} <span>${product.oldPrice}</span>`;

    document.getElementById('item-detail-modal').classList.add('active');
  });
});

document.querySelector('.close-icon').addEventListener('click', function (e) {
  e.preventDefault();
  document.getElementById('item-detail-modal').classList.remove('active');
});

