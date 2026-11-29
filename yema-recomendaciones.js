/* YEMA | Recomendaciones de productos — 3 Lirios */
(() => {
  "use strict";

  const CURRENT_PRODUCT_ID = "26933547";

  const RECOMMENDATIONS = {
    "26933547": [
      {
        url: "/kit-cuadrito/margaritas",
        name: "Margaritas"
      },
      {
        url: "/kit-cuadrito/3-honguitos",
        name: "3 Honguitos"
      }
    ]
  };

  const MODULE_ID = "yema-recommendations";
  const STYLE_ID = "yema-recommendations-style";

  const text = value =>
    (value || "").replace(/\s+/g, " ").trim();

  // Obtiene metadatos de las fichas de producto.
  function meta(doc, selectors) {
    for (const selector of selectors) {
      const node = doc.querySelector(selector);
      const value =
        node?.getAttribute("content") ||
        node?.textContent;

      if (text(value)) return text(value);
    }

    return "";
  }

  // Obtiene los datos de cada producto recomendado.
  async function getProduct(item) {
    const response = await fetch(item.url, {
      credentials: "same-origin"
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${item.url}`);
    }

    const doc = new DOMParser().parseFromString(
      await response.text(),
      "text/html"
    );

    const title = meta(doc, [
      'meta[property="og:title"]',
      'meta[name="twitter:title"]',
      "h1"
    ]);

    const image = meta(doc, [
      'meta[property="og:image"]',
      'meta[name="twitter:image"]'
    ]);

    const price = meta(doc, [
      'meta[property="product:price:amount"]',
      'meta[property="og:price:amount"]',
      '[itemprop="price"]'
    ]);

    const canonical =
      doc.querySelector('link[rel="canonical"]')?.href ||
      response.url;

    return {
      name: (title || item.name).replace(/\s*[|–-]\s*Yema.*$/i, ""),
      image: image ? new URL(image, response.url).href : "",
      price,
      url: canonical
    };
  }

  // Estilos del módulo.
  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      #${MODULE_ID} {
        margin: 32px 0 26px;
        padding-top: 22px;
        border-top: 1px solid rgba(0,0,0,.12);
        font-family: inherit;
      }

      #${MODULE_ID} .yema-rec-title {
        margin: 0 0 16px;
        font: inherit;
        font-size: 20px;
        line-height: 1.25;
        font-weight: 600;
      }

      #${MODULE_ID} .yema-rec-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 15px;
      }

      #${MODULE_ID} .yema-rec-card {
        display: block;
        min-width: 0;
        color: inherit;
        text-decoration: none;
      }

      #${MODULE_ID} .yema-rec-image-wrap {
        aspect-ratio: 1 / 1;
        overflow: hidden;
        background: #f3f1ed;
      }

      #${MODULE_ID} .yema-rec-image {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform .25s ease;
      }

      #${MODULE_ID} .yema-rec-card:hover .yema-rec-image {
        transform: scale(1.025);
      }

      #${MODULE_ID} .yema-rec-name {
        display: block;
        margin-top: 9px;
        font-size: 14px;
        line-height: 1.35;
        font-weight: 600;
      }

      #${MODULE_ID} .yema-rec-price {
        display: block;
        margin-top: 4px;
        font-size: 13px;
        opacity: .8;
      }

      @media (max-width: 480px) {
        #${MODULE_ID} {
          margin-top: 25px;
          padding-top: 19px;
        }

        #${MODULE_ID} .yema-rec-grid {
          gap: 10px;
        }

        #${MODULE_ID} .yema-rec-title {
          font-size: 18px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // Formatea el precio.
  function formatPrice(value) {
    const number = Number(
      String(value || "").replace(",", ".")
    );

    return Number.isFinite(number) && number > 0
      ? new Intl.NumberFormat("es-AR", {
          style: "currency",
          currency: "ARS",
          maximumFractionDigits: 0
        }).format(number)
      : "";
  }

  // Busca el párrafo que contiene el tiempo de despacho.
  function findDescriptionAnchor() {
    const phrase = "2 a 5 días hábiles";

    // Primero buscamos directamente el párrafo.
    const paragraphs = Array.from(
      document.querySelectorAll("p")
    );

    const target = paragraphs.find(element =>
      text(element.innerText).includes(phrase)
    );

    if (target) return target;

    // Alternativa si Empretienda utiliza otra estructura HTML.
    const candidates = Array.from(
      document.querySelectorAll("li, div, section, article")
    ).filter(element => {
      const content = text(element.innerText);

      if (!content.includes(phrase)) return false;

      // Evita elegir contenedores grandes si hay
      // un elemento hijo más específico.
      return !Array.from(element.children).some(child =>
        text(child.innerText).includes(phrase)
      );
    });

    candidates.sort((a, b) =>
      text(a.innerText).length - text(b.innerText).length
    );

    return candidates[0] || null;
  }

  // Construye y muestra las recomendaciones.
  function render(products, anchor) {
    if (document.getElementById(MODULE_ID)) return;

    const section = document.createElement("section");
    section.id = MODULE_ID;

    section.setAttribute(
      "aria-label",
      "También te puede interesar"
    );

    const heading = document.createElement("h2");
    heading.className = "yema-rec-title";
    heading.textContent = "También te puede interesar";

    const grid = document.createElement("div");
    grid.className = "yema-rec-grid";

    products.forEach(product => {
      const link = document.createElement("a");

      link.className = "yema-rec-card";
      link.href = product.url;

      if (product.image) {
        const wrap = document.createElement("div");
        wrap.className = "yema-rec-image-wrap";

        const img = document.createElement("img");
        img.className = "yema-rec-image";
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        wrap.appendChild(img);
        link.appendChild(wrap);
      }

      const name = document.createElement("span");
      name.className = "yema-rec-name";
      name.textContent = product.name;

      link.appendChild(name);

      const price = formatPrice(product.price);

      if (price) {
        const priceNode = document.createElement("span");
        priceNode.className = "yema-rec-price";
        priceNode.textContent = price;

        link.appendChild(priceNode);
      }

      grid.appendChild(link);
    });

    section.append(heading, grid);

    // Inserta las recomendaciones después del plazo de despacho.
    anchor.insertAdjacentElement("afterend", section);
  }

  // Inicialización.
  async function init() {
    const form = document.querySelector("#add_to_cart-form");

    const productId = form
      ?.querySelector('input[name="product"]')
      ?.value;

    // Solo funciona en la ficha de 3 Lirios.
    if (!form || productId !== CURRENT_PRODUCT_ID) return;

    const items = RECOMMENDATIONS[productId] || [];

    if (!items.length) return;

    addStyles();

    try {
      const products = await Promise.all(
        items.map(getProduct)
      );

      const anchor = findDescriptionAnchor();

      if (!anchor) {
        console.warn(
          "[Yema] No se encontró el párrafo de despacho. No se insertaron las recomendaciones."
        );
        return;
      }

      render(products, anchor);

      console.info(
        "[Yema] Recomendaciones insertadas después del plazo de despacho.",
        products
      );

    } catch (error) {
      console.error(
        "[Yema] Error al cargar recomendaciones:",
        error
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }

})();
