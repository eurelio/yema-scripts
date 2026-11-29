
/* YEMA | Recomendaciones de productos — Carrusel 3 Lirios */
(() => {
  "use strict";

  const CURRENT_PRODUCT_ID = "26933547";

  const RECOMMENDATIONS = {
    "26933547": [
      { url: "/kit-cuadrito/margaritas", name: "Margaritas" },
      { url: "/kit-cuadrito/3-honguitos", name: "3 Honguitos" },
      { url: "/kit-cuadrito/florario", name: "Florario" },
      { url: "/kit-cuadrito/casita-floral", name: "Casita Floral" }
    ]
  };

  const MODULE_ID = "yema-recommendations";
  const STYLE_ID = "yema-recommendations-style";

  const cleanText = value =>
    (value || "").replace(/\s+/g, " ").trim();

  function getMeta(doc, selectors) {
    for (const selector of selectors) {
      const node = doc.querySelector(selector);
      const value =
        node?.getAttribute("content") || node?.textContent;

      if (cleanText(value)) return cleanText(value);
    }

    return "";
  }

  async function getProduct(item) {
    const url = new URL(item.url, window.location.origin);

    const response = await fetch(url.href, {
      credentials: "same-origin"
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${url.href}`);
    }

    const html = await response.text();

    const doc = new DOMParser().parseFromString(
      html,
      "text/html"
    );

    const title = getMeta(doc, [
      'meta[property="og:title"]',
      'meta[name="twitter:title"]',
      "h1"
    ]);

    const image = getMeta(doc, [
      'meta[property="og:image"]',
      'meta[name="twitter:image"]'
    ]);

    const price = getMeta(doc, [
      'meta[property="product:price:amount"]',
      'meta[property="og:price:amount"]',
      '[itemprop="price"]'
    ]);

    const canonical =
      doc.querySelector('link[rel="canonical"]')?.href ||
      response.url;

    return {
      name: (title || item.name).replace(
        /\s*[|–-]\s*Yema.*$/i,
        ""
      ),
      image: image
        ? new URL(image, response.url).href
        : "",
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
        width: 100%;
        margin: 60px auto 0;
        padding: 0;
        background: transparent;
        font-family: 'Open Sans', sans-serif;
        box-sizing: border-box;
      }

      #${MODULE_ID} * {
        box-sizing: border-box;
      }

      #${MODULE_ID} .yema-rec-title {
        margin: 0 0 5px;
        padding: 0;
        color: #bf4b2d;
        font-family: 'Josefin Sans', sans-serif;
        font-size: 25px;
        font-weight: 400;
        line-height: 1.2;
        letter-spacing: .035em;
        text-transform: uppercase;
      }

      #${MODULE_ID} .yema-rec-subtitle {
        margin: 0 0 24px;
        padding: 0;
        color: #4a4a4a;
        font-family: 'Open Sans', sans-serif;
        font-size: 14px;
        font-weight: 400;
        line-height: 1.5;
      }

      #${MODULE_ID} .yema-rec-carousel {
        position: relative;
        width: 100%;
      }

      #${MODULE_ID} .yema-rec-track {
        display: flex;
        gap: 16px;
        width: 100%;
        overflow-x: auto;
        overflow-y: hidden;
        padding: 0 38px 8px;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
      }

      #${MODULE_ID} .yema-rec-track::-webkit-scrollbar {
        display: none;
      }

      #${MODULE_ID} .yema-rec-card {
        display: block;
        flex: 0 0 calc((100% - 16px) / 2);
        min-width: 0;
        color: inherit;
        text-decoration: none;
        scroll-snap-align: start;
      }

      #${MODULE_ID} .yema-rec-image-wrap {
        width: 100%;
        aspect-ratio: 1 / 1;
        overflow: hidden;
        background: transparent;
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
        color: #222222;
        font-family: 'Open Sans', sans-serif;
        font-size: 14px;
        font-weight: 600;
        line-height: 1.35;
      }

      #${MODULE_ID} .yema-rec-price {
        display: block;
        margin-top: 1px;
        color: #4a4a4a;
        font-family: 'Open Sans', sans-serif;
        font-size: 13px;
        font-weight: 400;
        line-height: 1.4;
      }

      #${MODULE_ID} .yema-rec-arrow {
        position: absolute;
        top: 42%;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 38px;
        padding: 0;
        border: 0;
        border-radius: 0;
        background: #ffffff;
        color: #555555;
        font-family: Arial, sans-serif;
        font-size: 29px;
        font-weight: 300;
        line-height: 1;
        cursor: pointer;
      }

      #${MODULE_ID} .yema-rec-arrow--prev {
        left: 0;
      }

      #${MODULE_ID} .yema-rec-arrow--next {
        right: 0;
      }

      #${MODULE_ID} .yema-rec-arrow:disabled {
        opacity: .2;
        cursor: default;
      }

      @media (max-width: 768px) {
        #${MODULE_ID} {
          margin-top: 50px;
          padding: 0;
        }

        #${MODULE_ID} .yema-rec-title {
          font-size: 20px;
        }

        #${MODULE_ID} .yema-rec-subtitle {
          margin-bottom: 19px;
          font-size: 13px;
        }

        #${MODULE_ID} .yema-rec-track {
          gap: 12px;
          padding: 0 0 8px;
        }

        #${MODULE_ID} .yema-rec-card {
          flex: 0 0 62%;
        }

        #${MODULE_ID} .yema-rec-name {
          margin-top: 9px;
          font-size: 13px;
        }

        #${MODULE_ID} .yema-rec-price {
          font-size: 12px;
        }

        #${MODULE_ID} .yema-rec-arrow {
          display: none;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        #${MODULE_ID} .yema-rec-track {
          scroll-behavior: auto;
        }

        #${MODULE_ID} .yema-rec-image {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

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

  function findDescriptionAnchor() {
    const paragraphs = Array.from(
      document.querySelectorAll(
        ".product-vip__description p"
      )
    );

    const matches = paragraphs.filter(paragraph =>
      cleanText(paragraph.innerText).includes(
        "Cada pedido se produce a demanda"
      )
    );

    // La última coincidencia corresponde a la última
    // descripción duplicada de Empretienda.
    return matches[matches.length - 1] || null;
  }

  function render(products, anchor) {
    if (document.getElementById(MODULE_ID)) return;

    const section = document.createElement("section");
    section.id = MODULE_ID;
    section.setAttribute(
      "aria-label",
      "También te puede gustar"
    );

    const heading = document.createElement("h2");
    heading.className = "yema-rec-title";
    heading.textContent = "TAMBIÉN TE PUEDE GUSTAR";

    const subtitle = document.createElement("p");
    subtitle.className = "yema-rec-subtitle";
    subtitle.textContent = "Descubrí otros diseños";

    const carousel = document.createElement("div");
    carousel.className = "yema-rec-carousel";

    const track = document.createElement("div");
    track.className = "yema-rec-track";

    products.forEach(product => {
      const link = document.createElement("a");
      link.className = "yema-rec-card";
      link.href = product.url;

      if (product.image) {
        const imageWrap = document.createElement("div");
        imageWrap.className = "yema-rec-image-wrap";

        const img = document.createElement("img");
        img.className = "yema-rec-image";
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";
        img.decoding = "async";

        imageWrap.appendChild(img);
        link.appendChild(imageWrap);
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

      track.appendChild(link);
    });

    const previous = document.createElement("button");
    previous.type = "button";
    previous.className =
      "yema-rec-arrow yema-rec-arrow--prev";
    previous.setAttribute(
      "aria-label",
      "Ver productos anteriores"
    );
    previous.textContent = "‹";

    const next = document.createElement("button");
    next.type = "button";
    next.className =
      "yema-rec-arrow yema-rec-arrow--next";
    next.setAttribute(
      "aria-label",
      "Ver más productos"
    );
    next.textContent = "›";

    function updateArrows() {
      const maxScroll =
        track.scrollWidth - track.clientWidth;

      previous.disabled = track.scrollLeft <= 2;
      next.disabled =
        track.scrollLeft >= maxScroll - 2;
    }

    previous.addEventListener("click", () => {
      track.scrollBy({
        left: -track.clientWidth,
        behavior: "smooth"
      });
    });

    next.addEventListener("click", () => {
      track.scrollBy({
        left: track.clientWidth,
        behavior: "smooth"
      });
    });

    track.addEventListener("scroll", updateArrows, {
      passive: true
    });

    carousel.append(track, previous, next);
    section.append(heading, subtitle, carousel);

    anchor.insertAdjacentElement("afterend", section);

    requestAnimationFrame(updateArrows);
    window.addEventListener("resize", updateArrows);
  }

  async function init() {
    const form = document.querySelector(
      "#add_to_cart-form"
    );

    const productId = form
      ?.querySelector('input[name="product"]')
      ?.value;

    if (!form || productId !== CURRENT_PRODUCT_ID) {
      return;
    }

    const items = RECOMMENDATIONS[productId] || [];

    if (items.length !== 4) return;

    const description = findDescriptionAnchor();

    if (!description) {
      console.warn(
        "[Yema] No se encontró el final de la descripción. " +
        "No se insertaron las recomendaciones."
      );
      return;
    }

    addStyles();

    try {
      const products = await Promise.all(
        items.map(getProduct)
      );

      render(products, description);

      console.info(
        "[Yema] Carrusel de recomendaciones cargado.",
        products
      );
    } catch (error) {
      console.error(
        "[Yema] Error al cargar las recomendaciones:",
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
