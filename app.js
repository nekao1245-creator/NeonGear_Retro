const API_URL = "http://localhost:3000/api/products";

// ✅ Si un producto NO trae imageUrl, se usa este fallback
const FALLBACK_IMG = "./assets/products/apex-pro-tkl.jpg";

function moneyMXN(value) {
  const n = Number(value) || 0;
  return "$" + n.toLocaleString("es-MX");
}

function safeText(t) {
  return (t ?? "").toString();
}

function normalizeImageUrl(url) {
  // Si viene vacío o null, usa fallback
  if (!url) return FALLBACK_IMG;

  // Si ya es URL web (http/https), la dejamos
  if (url.startsWith("http://") || url.startsWith("https://")) return url;

  // Si ya viene como ruta local tipo "./assets/..."
  if (url.startsWith("./") || url.startsWith("/")) return url;

  // Si viene solo el nombre del archivo, lo asumimos dentro de assets/products
  return `./assets/products/${url}`;
}

function renderProducts(list, gridEl, statusEl) {
  gridEl.innerHTML = "";

  if (!Array.isArray(list) || list.length === 0) {
    statusEl.textContent = "Sin productos.";
    return;
  }

  statusEl.textContent = `Productos: ${list.length}`;

  for (const p of list) {
    const img = normalizeImageUrl(p.imageUrl);
    const name = safeText(p.name);
    const desc = safeText(p.description);
    const cat = safeText(p.category);
    const price = moneyMXN(p.price);

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="imgWrap">
        <img src="${img}" alt="${name}" onerror="this.src='${FALLBACK_IMG}'">
      </div>
      <div class="cardBody">
        <div class="name">${name}</div>
        <div class="desc">${desc}</div>
        <div class="row">
          <span class="tag">${cat}</span>
          <button class="buy" type="button">${price}</button>
        </div>
      </div>
    `;

    gridEl.appendChild(card);
  }
}

async function loadAll() {
  const sCat = document.getElementById("statusText");
  const gridCatalogo = document.getElementById("productsGrid");

  const statusTeclados = document.getElementById("status-teclados");
  const statusMouses = document.getElementById("status-mouses");
  const statusAudifonos = document.getElementById("status-audifonos");
  const statusMousepads = document.getElementById("status-mousepads");

  const gridTeclados = document.getElementById("grid-teclados");
  const gridMouses = document.getElementById("grid-mouses");
  const gridAudifonos = document.getElementById("grid-audifonos");
  const gridMousepads = document.getElementById("grid-mousepads");

  try {
    if (sCat) sCat.textContent = "Cargando desde MongoDB...";

    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const products = await res.json();

    // ✅ Catálogo general
    if (gridCatalogo && sCat) renderProducts(products, gridCatalogo, sCat);

    // ✅ Filtrado por categoría (ajusta si tus categorías son diferentes)
    const teclados = products.filter(p => p.category === "teclados");
    const mouses = products.filter(p => p.category === "mouses");
    const audifonos = products.filter(p => p.category === "audifonos");
    const mousepads = products.filter(p => p.category === "mousepads");

    if (gridTeclados && statusTeclados) renderProducts(teclados, gridTeclados, statusTeclados);
    if (gridMouses && statusMouses) renderProducts(mouses, gridMouses, statusMouses);
    if (gridAudifonos && statusAudifonos) renderProducts(audifonos, gridAudifonos, statusAudifonos);
    if (gridMousepads && statusMousepads) renderProducts(mousepads, gridMousepads, statusMousepads);

  } catch (err) {
    console.error(err);
    if (sCat) sCat.textContent = "No se pudo cargar la API. Revisa que el backend esté encendido.";
    if (statusTeclados) statusTeclados.textContent = "Error";
    if (statusMouses) statusMouses.textContent = "Error";
    if (statusAudifonos) statusAudifonos.textContent = "Error";
    if (statusMousepads) statusMousepads.textContent = "Error";
  }
}

document.addEventListener("DOMContentLoaded", loadAll);
