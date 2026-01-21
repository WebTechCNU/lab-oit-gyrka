<?php
require 'config.php';

$stmt = $pdo->query("SELECT * FROM products");
$products = $stmt->fetchAll();
?>

<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Каталог | INTI RÁRI</title>
  <link rel="stylesheet" href="styles.css" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet"/>
</head>
<body>

  <div id="header-placeholder"></div>

  <main class="catalog container">

    <div class="back-button">
      <a href="homepage.html" class="back-link">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="#1B4725" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Головна
      </a>
    </div>   

    <h1 class="catalog-title">Каталог подарункiв</h1>

    <div class="catalog-wrapper">
      
      <aside class="filters">
        <h2>Фільтрувати</h2>

        <div class="filter-group">
          <h3>Категорії</h3>
          <label><input type="checkbox" name="category" value="сумка"> Сумки</label>
          <label><input type="checkbox" name="category" value="аксесуар"> Аксесуари</label>
          <label><input type="checkbox" name="category" value="ювелір"> Ювелірні вироби</label>
          <label><input type="checkbox" name="category" value="інше"> Інше</label>
        </div>

        <div class="filter-group">
          <h3>Бренди</h3>
          <label><input type="checkbox" name="brand" value="roccobarocco"> Roccobarocco</label>
          <label><input type="checkbox" name="brand" value="maserati"> Maserati</label>
          <label><input type="checkbox" name="brand" value="trussardi"> Trussardi</label>
          <label><input type="checkbox" name="brand" value="calvin klein"> Calvin Klein</label>
        </div>

        <div class="filter-group">
          <h3>Ціна</h3>
          <div class="price-values">
            <span id="min-price">₴1000</span>
            <span id="max-price">₴10000</span>
          </div>
          <input type="range" id="price-min" min="1000" max="10000" value="1000" step="100">
          <input type="range" id="price-max" min="1000" max="10000" value="10000" step="100">
        </div>

        <button class="btn-secondary filter-btn">Застосувати</button>
      </aside>

      <section class="catalog-products">
        <section class="product-grid">

          <?php foreach ($products as $product): ?>
            <div class="product-card" onclick="openModal(
              '<?= htmlspecialchars($product['title']) ?>',
              '<?= htmlspecialchars($product['brand']) ?>',
              '<?= htmlspecialchars($product['description']) ?>',
              '<?= htmlspecialchars($product['price']) ?>',
              '<?= htmlspecialchars($product['image']) ?>'
            )">
              <img src="<?= htmlspecialchars($product['image']) ?>" alt="<?= htmlspecialchars($product['title']) ?>">
              <h3><?= htmlspecialchars($product['title']) ?></h3>
              <p class="brand"><?= htmlspecialchars($product['brand']) ?></p>
              <p class="price"><?= htmlspecialchars($product['price']) ?> грн</p>
            </div>
          <?php endforeach; ?>

        </section>
      </section>
    </div>
  </main>

  <div class="pagination">
    <button class="pagination-btn"></button>
    <ul class="pagination-pages">
    </ul>
    <button class="pagination-btn"></button>
  </div>

  <section class="newsletter">
    <div class="newsletter-wrapper">
      <div class="newsletter-text">
        <h3>Будьте у курсі новинок та ексклюзивних пропозицій.</h3>
      </div>
      <form class="newsletter-form">
        <input type="email" placeholder="Електронна адреса" />
        <button type="submit" class="btn-secondary">Підписатися</button>
      </form>
    </div>
  </section>

  <div class="modal" id="product-modal">
    <div class="modal-content">
      <span class="modal-close" id="modal-close">&times;</span>
      
      <div class="modal-image-wrapper">
        <img src="" alt="" id="modal-image">
      </div>

      <div class="modal-details">
        <h2 id="modal-title"></h2>
        <p class="modal-brand" id="modal-brand"></p>
        <p class="modal-description" id="modal-description"></p>
        <p class="modal-price" id="modal-price"></p>
        <button class="btn-secondary" id="add-to-cart-btn">Додати в кошик</button>
      </div>
    </div>
  </div>

  <div id="footer-placeholder"></div>

  <script>
    function openModal(title, brand, description, price, image) {
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-brand').textContent = brand;
      document.getElementById('modal-description').textContent = description;
      document.getElementById('modal-price').textContent = price + ' грн';
      document.getElementById('modal-image').src = image;
      document.getElementById('product-modal').style.display = 'block';
    }

    document.getElementById('modal-close').addEventListener('click', function () {
      document.getElementById('product-modal').style.display = 'none';
    });
  </script>

</body>
</html>
