// Загрузка хедера и футера
async function loadHTML(selector, file) {
  const res = await fetch(file);
  const text = await res.text();
  document.querySelector(selector).innerHTML = text;

  if (selector === "#header-placeholder") {
    initHeaderScripts();
  }
}

loadHTML("#header-placeholder", "header.html");
loadHTML("#footer-placeholder", "footer.html");

// Скрипты для хэдера
function initHeaderScripts() {
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');
  const searchIcon = document.getElementById('search-icon');
  const searchBar = document.getElementById('search-bar');
  const closeSearch = document.getElementById('close-search');

  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  if (searchIcon && searchBar && closeSearch) {
    searchIcon.addEventListener('click', () => {
      searchBar.classList.remove('hidden');
      searchIcon.style.display = 'none';
    });

    closeSearch.addEventListener('click', () => {
      searchBar.classList.add('hidden');
      searchIcon.style.display = 'inline-block';
    });
  }
}

// Основной функционал
document.addEventListener('DOMContentLoaded', function () {
  const products = [
    {
      title: "Жіноча сумка",
      brand: "Roccobarocco",
      price: 5800,
      image: "img/catalog-bag.jpg",
      description: "Елегантна жіноча сумка з натуральної шкіри. Створена для стильних подарунків."
    },
    {
      title: "Годинник",
      brand: "maserati",
      price: 8600,
      image: "img/catalog-watch.jpg",
      description: "Преміальний жіночий годинник Maserati з італійською душею."
    },
    {
      title: "Чоловічий ремінь",
      brand: "calvin",
      price: 3600,
      image: "img/catalog-belt.jpg",
      description: "Класичний ремінь Calvin Klein для елегантного образу."
    },
    {
      title: "Жіночий гаманець",
      brand: "trussardi",
      price: 4000,
      image: "img/catalog-wallet.jpg",
      description: "Функціональний гаманець Trussardi для стильних леді."
    }
  ];

  let currentPage = 1;
  const productsPerPage = 4;
  let filteredProducts = [...products];

  function renderProducts(productList) {
    const container = document.querySelector('.product-grid');
    if (!container) return;
    container.innerHTML = "";

    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const paginated = productList.slice(start, end);

    paginated.forEach(product => {
      const productCard = `
        <a href="#" class="product-card" data-title="${product.title}" data-brand="${product.brand}" data-price="${product.price}" data-image="${product.image}" data-description="${product.description}">
          <img src="${product.image}" alt="${product.title}">
          <div class="product-info">
            <h3>${product.title}</h3>
            <div class="brand-name">${product.brand}</div>
            <div class="price">₴${product.price}</div>
          </div>
        </a>
      `;
      container.insertAdjacentHTML('beforeend', productCard);
    });
  }

  function renderPagination(totalItems) {
    const pagination = document.querySelector('.pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(totalItems / productsPerPage);
    let html = `<button ${currentPage === 1 ? 'disabled' : ''} class="prev-btn">← Попередня</button>`;

    for (let i = 1; i <= totalPages; i++) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }

    html += `<button ${currentPage === totalPages ? 'disabled' : ''} class="next-btn">Наступна →</button>`;
    pagination.innerHTML = html;

    pagination.querySelectorAll('.page-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentPage = +btn.dataset.page;
        renderProducts(filteredProducts);
        renderPagination(filteredProducts.length);
      });
    });

    pagination.querySelector('.prev-btn')?.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        renderProducts(filteredProducts);
        renderPagination(filteredProducts.length);
      }
    });

    pagination.querySelector('.next-btn')?.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderProducts(filteredProducts);
        renderPagination(filteredProducts.length);
      }
    });
  }

  function applyFilters() {
    const selectedBrands = Array.from(document.querySelectorAll('input[name="brand"]:checked')).map(cb => cb.value.toLowerCase());
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value.toLowerCase());
    const min = +document.getElementById('price-min').value;
    const max = +document.getElementById('price-max').value;

    filteredProducts = products.filter(product => {
      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(product.brand.toLowerCase());
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.some(cat => product.title.toLowerCase().includes(cat));
      const priceMatch = product.price >= min && product.price <= max;
      return brandMatch && categoryMatch && priceMatch;
    });

    currentPage = 1;
    renderProducts(filteredProducts);
    renderPagination(filteredProducts.length);
  }

  document.querySelector('.filter-btn')?.addEventListener('click', applyFilters);

  // Инициализация
  applyFilters();

  // Модалка
  function openModal(product) {
    document.getElementById('modal-title').textContent = product.title;
    document.getElementById('modal-brand').textContent = product.brand;
    document.getElementById('modal-price').textContent = `₴${product.price}`;
    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('product-modal').style.display = 'flex';
  }

  function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('.product-card')) {
      const card = e.target.closest('.product-card');
      const product = {
        title: card.dataset.title,
        brand: card.dataset.brand,
        price: card.dataset.price,
        image: card.dataset.image,
        description: card.dataset.description
      };
      openModal(product);
    }

    if (e.target.id === 'modal-close' || e.target.id === 'product-modal') {
      closeModal();
    }
  });
});
