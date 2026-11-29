
/* YEMA | Recomendaciones de productos — 3 Lirios */
(() => {
  "use strict";

  const CURRENT_PRODUCT_ID = "26933547";

  const RECOMMENDATIONS = {
    "26933547": [
      { url: "/kit-cuadrito/margaritas", name: "Margaritas" },
      { url: "/kit-cuadrito/3-honguitos", name: "3 Honguitos" }
    ]
  };

  const MODULE_ID = "yema-recommendations";
  const STYLE_ID = "yema-recommendations-style";

  const text = value => (value || "").replace(/\s+/g, " ").trim();

  function meta(doc, selectors) {
    for (const selector of selectors) {
      const node = doc.querySelector(selector);
      const value = node?.getAttribute("content") || node?.textContent;

      if (text(value)) return text(value);
    }

    return "";
  }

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
      doc.querySelector('link[rel="canonical"]')?.href || response.url;

    return {
      name: (title || item.name).replace(/\s*[|–-]\s*Yema.*$/i, ""),
      image: image ? new URL(image, response.url).href : "",
      price,
      url: canonical
    };
  }

  function addStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      #${MODULE_ID} {
        box-sizing: border-box;
        position: relative;
        left: 50%;
        width: 100vw;
        margin: 60px 0 40px -50vw;
        padding: 0 clamp(18px, 4vw, 48px);
        background: transparent;
        font-family: "Open Sans", sans-serif;
      }

      #${MODULE_ID} .yema-rec-inner {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
      }

      #${MODULE_ID} .yema-rec-title {
        margin: 0 0 5px;
        padding: 0;
        color: #B75135;
        font-family: "Josefin Sans", sans-serif;
        font-size: 21px;
        line-height: 1.3;
        font-weight: 500;
        letter-spacing: .045em;
        text-align: left;
      }

      #${MODULE_ID} .yema-rec-subtitle {
        margin: 0 0 22px;
        padding: 0;
        color: #554B44;
        font-family: "Open Sans", sans-serif;
        font-size: 14px;
        line-height: 1.4;
        font-weight: 400;
      }

      #${MODULE_ID} .yema-rec-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }

      #${MODULE_ID} .yema-rec-card {
        display: block;
        min-width: 0;
        color: #493B32;
        text-decoration: none;
      }

      #${MODULE_ID} .yema-rec-image-wrap {
        aspect-ratio: 1 / 1;
        overflow: hidden;
        background: transparent;
      }

      #${MODULE_ID} .yema-rec-image {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform .3s ease;
      }

      #${MODULE_ID} .yema-rec-card:hover .yema-rec-image {
        transform: scale(1.025);
      }

      #${MODULE_ID} .yema-rec-name {
        display: block;
        margin-top: 9px;
        color: #493B32;
        font-family: "Open Sans", sans-serif;
        font-size: 14px;
        line-height: 1.25;
        font-weight: 600;
      }

      #${MODULE_ID} .yema-rec-price {
        display: block;
        margin-top: 1px;
        color: #76695F;
        font-family: "Open Sans", sans-serif;
        font-size: 13px;
        line-height: 1.25;
        font-weight: 400;
      }

      @media (max-width: 480px) {
        #${MODULE_ID} {
          margin-top: 50px;
          margin-bottom: 34px;
          padding: 0 18px;
        }

        #${MODULE_ID} .yema-rec-title {
          margin-bottom: 5px;
          font-size: 19px;
        }

        #${MODULE_ID} .yema-rec-subtitle {
          margin-bottom: 20px;
          font-size: 13px;
        }

        #${MODULE_ID} .yema-rec-grid {
          gap: 11px;
        }

        #${MODULE_ID} .yema-rec-name {
          margin-top: 9px;
          font-size: 13px;
        }

        #${MODULE_ID} .yema-rec-price {
          margin-top: 1px;
          font-size: 12px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function formatPrice(value) {
    const number = Number(String(value || "").replace(",", "."));

    return Number.isFinite(number) && number > 0
      ? new Intl.NumberFormat("es-AR", {
          style: "currency",
          currency: "ARS",
          maximumFractionDigits: 0
        }).format(number)
      : "";
  }

  // Busca la última aparición del párrafo que cierra la descripción.
  function findDescriptionAnchor() {
    const phrase = "Cada pedido se produce a demanda";

    const paragraphs = Array.from(
      document.querySelectorAll("p")
    );

    const matches = paragraphs.filter(element =>
      text(element.innerText).includes(phrase)
    );

    if (matches.length) {
      return matches[matches.length - 1];
    }

    // Alternativa si Empretienda no utiliza etiquetas <p>.
    const candidates = Array.from(
      document.querySelectorAll("li, div, section, article")
    ).filter(element => {
      if (!text(element.innerText).includes(phrase)) return false;

      return !Array.from(element.children).some(child =>
        text(child.innerText).includes(phrase)
      );
    });

    return candidates[candidates.length - 1] || null;
  }

  function render(products, anchor) {
    if (document.getElementById(MODULE_ID)) return;

    const section = document.createElement("section");
    section.id = MODULE_ID;
    section.setAttribute(
      "aria-label",
      "Otros diseños que podrían gustarte"
    );

    const inner = document.createElement("div");
    inner.className = "yema-rec-inner";

    const heading = document.createElement("h2");
    heading.className = "yema-rec-title";
    heading.textContent = "¿TE GUSTÓ ESTE DISEÑO?";

    const subtitle = document.createElement("p");
    subtitle.className = "yema-rec-subtitle";
    subtitle.textContent = "Mirá estos otros.";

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

    inner.append(heading, subtitle, grid);
    section.appendChild(inner);

    anchor.insertAdjacentElement("afterend", section);
  }

  async function init() {
    const form = document.querySelector("#add_to_cart-form");

    const productId = form
      ?.querySelector('input[name="product"]')
      ?.value;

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
          "[Yema] No se encontró el final de la descripción."
        );
        return;
      }

      render(products, anchor);

      console.info(
        "[Yema] Recomendaciones insertadas al final de la descripción.",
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
    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });
  } else {
    init();
  }
})();
