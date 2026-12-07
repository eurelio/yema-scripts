/* YEMA | Recomendaciones de productos — Kit Cuadrito + Kit Cuadro */
(() => {
  "use strict";

  const MODULE_ID = "yema-recommendations";
  const STYLE_ID = "yema-recommendations-style";
  const CATEGORY_PATHS = {
    "kit-cuadrito": "/kit-cuadrito",
    "kit-cuadro": "/kit-cuadro"
  };

  // Matriz definitiva Kit Cuadrito.
  const CATALOGS = {
    "kit-cuadrito": {
      "casita-floral": {
        name: "Casita Floral",
        recommendations: ["3-honguitos", "3-lirios", "margaritas", "salchicha-floral"]
      },
      "3-lirios": {
        name: "3 Lirios",
        recommendations: ["margaritas", "3-honguitos", "florario", "casita-floral"]
      },
      "florario": {
        name: "Florario",
        recommendations: ["3-lirios", "margaritas", "3-honguitos", "salchicha-floral"]
      },
      "gatito-floral": {
        name: "Gatito Floral",
        recommendations: ["salchicha-floral", "3-lirios", "florario", "3-honguitos"]
      },
      "salchicha-floral": {
        name: "Salchicha Floral",
        recommendations: ["3-honguitos", "3-lirios", "gatito-floral", "florario"]
      },
      "tortuga": {
        name: "Tortuga",
        recommendations: ["ballena", "salchicha-floral", "gatito-floral", "pajarito-floral-2"]
      },
      "ballena": {
        name: "Ballena",
        recommendations: ["tortuga", "3-honguitos", "salchicha-floral", "casita-floral"]
      },
      "retro-pop-3": {
        name: "Retro Pop 3",
        recommendations: ["retro-pop-2", "retro-pop-1", "casita-floral", "florario"]
      },
      "retro-pop-2": {
        name: "Retro Pop 2",
        recommendations: ["retro-pop-1", "retro-pop-3", "salchicha-floral", "3-honguitos"]
      },
      "retro-pop-1": {
        name: "Retro Pop 1",
        recommendations: ["3-honguitos", "margaritas", "retro-pop-2", "salchicha-floral"]
      },
      "margaritas": {
        name: "Margaritas",
        recommendations: ["3-honguitos", "3-lirios", "florario", "arrecife"]
      },
      "pajarito-floral-2": {
        name: "Pajarito Floral 2",
        recommendations: ["3-honguitos", "3-honguitos-2", "florario", "margaritas"]
      },
      "pajarito-floral": {
        name: "Pajarito Floral",
        recommendations: ["pajarito-floral-2", "3-lirios", "florario", "margaritas"]
      },
      "floral": {
        name: "Floral",
        recommendations: ["4-flores", "arrecife", "3-honguitos", "3-lirios"]
      },
      "4-flores": {
        name: "4 Flores",
        recommendations: ["floral", "florario", "arrecife", "3-lirios"]
      },
      "arrecife": {
        name: "Arrecife",
        recommendations: ["margaritas", "3-honguitos", "3-lirios", "casita-floral"]
      },
      "3-honguitos-2": {
        name: "3 Honguitos 2",
        recommendations: ["3-honguitos", "margaritas", "pajarito-floral-2", "casita-floral"]
      },
      "3-honguitos": {
        name: "3 Honguitos",
        recommendations: ["3-lirios", "margaritas", "salchicha-floral", "florario"]
      },
      "algas": {
        name: "Algas",
        recommendations: ["casita-floral", "florario", "3-honguitos", "margaritas"]
      }
    },

    // Matriz definitiva Kit Cuadro.
    "kit-cuadro": {
      "jardin-de-primavera": {
        name: "Jardín de Primavera",
        recommendations: ["jarron-de-flores", "amanecer-marino", "5-flores", "botanico"]
      },
      "amanecer-marino": {
        name: "Amanecer Marino",
        recommendations: ["jardin-de-primavera", "amanecer", "botanico", "5-flores"]
      },
      "amanecer": {
        name: "Amanecer",
        recommendations: ["5-flores", "amanecer-marino", "coral", "jarron-de-flores"]
      },
      "corolas": {
        name: "Corolas",
        recommendations: ["jarron-de-flores", "5-flores", "jardin-de-primavera", "florcitas"]
      },
      "petalos": {
        name: "Pétalos",
        recommendations: ["5-flores", "florcitas", "jardin-de-primavera", "jarron-de-flores"]
      },
      "laminarias": {
        name: "Laminarias",
        recommendations: ["jarron-de-flores", "jardin-de-primavera", "coral", "florcitas"]
      },
      "5-flores": {
        name: "5 Flores",
        recommendations: ["jarron-de-flores", "petalos", "botanico", "florcitas"]
      },
      "jarron-de-flores": {
        name: "Jarrón de Flores",
        recommendations: ["5-flores", "botanico", "jardin-de-primavera", "florcitas"]
      },
      "botanico": {
        name: "Botánico",
        recommendations: ["jarron-de-flores", "5-flores", "amanecer-marino", "florcitas"]
      },
      "florcitas": {
        name: "Florcitas",
        recommendations: ["5-flores", "botanico", "coral", "jarron-de-flores"]
      },
      "coral": {
        name: "Coral",
        recommendations: ["5-flores", "florcitas", "amanecer", "amanecer-marino"]
      },
      "peras": {
        name: "Peras",
        recommendations: ["naranjas", "jardin-de-primavera", "5-flores", "petalos"]
      },
      "naranjas": {
        name: "Naranjas",
        recommendations: ["jarron-de-flores", "peras", "florcitas", "amanecer"]
      }
    }
  };

  const cleanText = value =>
    (value || "").replace(/\s+/g, " ").trim();

  function getMeta(doc, selectors) {
    for (const selector of selectors) {
      const node = doc.querySelector(selector);
      if (!node) continue;

      const value =
        node.getAttribute("content") || node.textContent;

      if (cleanText(value)) return cleanText(value);
    }

    return "";
  }

  function normalizeSlug(value) {
    return decodeURIComponent(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function getCurrentProduct() {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const category = parts.find(part => CATEGORY_PATHS[part]);
    if (!category) return null;

    const categoryIndex = parts.indexOf(category);
    const slug = normalizeSlug(parts[categoryIndex + 1] || "");
    const catalog = CATALOGS[category];

    if (!catalog || !catalog[slug]) return null;

    return {
      category,
      categoryUrl: CATEGORY_PATHS[category],
      slug,
      product: catalog[slug],
      catalog
    };
  }

  async function getProduct(slug, categoryUrl, catalog, categoryLinks) {
    const fallbackUrl = `${categoryUrl}/${slug}`;
    const itemUrl = categoryLinks.get(slug) || fallbackUrl;
    const url = new URL(itemUrl, window.location.origin);

    const response = await fetch(url.href, {
      credentials: "same-origin"
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} en ${url.pathname}`);
    }

    const doc = new DOMParser().parseFromString(
      await response.text(),
      "text/html"
    );

    const fallback = catalog[slug]?.name || slug;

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
      name: (title || fallback).replace(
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

  async function getCategoryLinks(categoryUrl) {
    const response = await fetch(
      new URL(categoryUrl, window.location.origin).href,
      { credentials: "same-origin" }
    );

    if (!response.ok) return new Map();

    const doc = new DOMParser().parseFromString(
      await response.text(),
      "text/html"
    );

    const links = new Map();

    doc.querySelectorAll("a[href]").forEach(anchor => {
      const href = anchor.getAttribute("href");
      if (!href) return;

      const path = new URL(href, window.location.origin).pathname;
      const parts = path.split("/").filter(Boolean);
      const category = parts.find(part => CATEGORY_PATHS[part]);

      if (category !== categoryUrl.slice(1)) return;

      const categoryIndex = parts.indexOf(category);
      const slug = normalizeSlug(parts[categoryIndex + 1] || "");

      if (slug) links.set(slug, href);
    });

    return links;
  }

  function addStyles() {
    document.getElementById(STYLE_ID)?.remove();

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      #${MODULE_ID} {
        width: 100%;
        margin: 85px 0 26px;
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
        margin: 0 0 28px;
        padding: 0;
        color: #4a4a4a;
        font-family: 'Open Sans', sans-serif;
        font-size: 16px;
        font-weight: 400;
        line-height: 1.5;
      }

      #${MODULE_ID} .yema-rec-track {
        display: flex;
        gap: 16px;
        width: 100%;
        overflow-x: auto;
        overflow-y: hidden;
        padding: 0 0 8px;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        scrollbar-width: none;
        -webkit-overflow-scrolling: touch;
        cursor: grab;
        user-select: none;
        -webkit-user-select: none;
      }

      #${MODULE_ID} .yema-rec-track::-webkit-scrollbar {
        display: none;
      }

      #${MODULE_ID} .yema-rec-track.is-dragging {
        cursor: grabbing;
        scroll-behavior: auto;
        scroll-snap-type: none;
      }

      #${MODULE_ID} .yema-rec-card {
        display: block;
        flex: 0 0 calc((100% - 16px) / 2);
        min-width: 0;
        color: inherit;
        text-decoration: none;
        scroll-snap-align: start;
        -webkit-user-drag: none;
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
        pointer-events: none;
        transition: transform .25s ease;
      }

      #${MODULE_ID} .yema-rec-card:hover .yema-rec-image {
        transform: scale(1.025);
      }

      #${MODULE_ID} .yema-rec-name {
        display: block;
        margin-top: 9px;
        color: #222;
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

      @media (max-width: 768px) {
        #${MODULE_ID} {
          margin-top: 75px;
        }

        #${MODULE_ID} .yema-rec-title {
          font-size: 20px;
        }

        #${MODULE_ID} .yema-rec-subtitle {
          margin-bottom: 23px;
          font-size: 15px;
        }

        #${MODULE_ID} .yema-rec-track {
          gap: 12px;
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
      }

      @media (hover: none) and (pointer: coarse) {
        #${MODULE_ID} .yema-rec-track {
          cursor: auto;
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
    const raw = String(value || "").trim();

    const normalized = raw.includes(",")
      ? raw.replace(/\./g, "").replace(",", ".")
      : raw;

    const number = Number(normalized);

    return Number.isFinite(number) && number > 0
      ? new Intl.NumberFormat("es-AR", {
          style: "currency",
          currency: "ARS",
          maximumFractionDigits: 0
        }).format(number)
      : "";
  }

  // Busca el párrafo de anclaje que realmente está visible.
  function findDescriptionAnchor() {
    const paragraphs = [
      ...document.querySelectorAll(".product-vip__description p")
    ];

    return paragraphs.find(paragraph =>
      cleanText(paragraph.innerText).includes(
        "Cada pedido se produce a demanda"
      ) && paragraph.getClientRects().length > 0
    ) || null;
  }

  function render(products, anchor) {
    // Elimina una instancia anterior que pudiera haber quedado
    // insertada en el contenedor oculto para escritorio o mobile.
    const existingModule = document.getElementById(MODULE_ID);
    if (existingModule) existingModule.remove();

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
        img.draggable = false;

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

    // Arrastre con mouse en escritorio.
    let isDragging = false;
    let startX = 0;
    let startScrollLeft = 0;
    let dragged = false;

    track.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      isDragging = true;
      dragged = false;
      startX = event.clientX;
      startScrollLeft = track.scrollLeft;

      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    });

    track.addEventListener("pointermove", event => {
      if (!isDragging) return;

      const distance = event.clientX - startX;

      if (Math.abs(distance) > 5) dragged = true;

      if (dragged) {
        event.preventDefault();
        track.scrollLeft = startScrollLeft - distance;
      }
    });

    function stopDragging() {
      if (!isDragging) return;

      isDragging = false;
      track.classList.remove("is-dragging");

      if (dragged) {
        track.dataset.justDragged = "true";

        window.setTimeout(
          () => delete track.dataset.justDragged,
          150
        );
      }
    }

    track.addEventListener("pointerup", stopDragging);
    track.addEventListener("pointercancel", stopDragging);
    track.addEventListener("lostpointercapture", stopDragging);

    track.addEventListener("click", event => {
      if (track.dataset.justDragged === "true") {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    section.append(heading, subtitle, track);
    anchor.insertAdjacentElement("afterend", section);
  }

  async function init() {
    const current = getCurrentProduct();
    if (!current) return;

    const anchor = findDescriptionAnchor();

    if (!anchor) {
      console.warn(
        "[Yema] No se encontró el final de la descripción."
      );
      return;
    }

    addStyles();

    try {
      const categoryLinks = await getCategoryLinks(current.categoryUrl);

      const results = await Promise.allSettled(
        current.product.recommendations.map(
          slug => getProduct(
            slug,
            current.categoryUrl,
            current.catalog,
            categoryLinks
          )
        )
      );

      const products = results
        .filter(result => result.status === "fulfilled")
        .map(result => result.value);

      results.forEach((result, index) => {
        if (result.status === "rejected") {
          console.warn(
            `[Yema] No se pudo cargar ${current.product.recommendations[index]}:`,
            result.reason
          );
        }
      });

      if (!products.length) return;

      render(products, anchor);

      console.info(
        `[Yema] Recomendaciones cargadas para ${current.product.name} (${current.category}).`,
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
