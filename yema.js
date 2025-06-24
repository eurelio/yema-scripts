<script>
document.addEventListener("DOMContentLoaded", function () {
  const secciones = [
    {
      titulo: "KIT PARA PINTAR POR NÚMEROS EN MADERA",
      url: "https://yemaproyectos.com/kit-para-pintar-por-numeros"
    },
    {
      titulo: "KIT CUADRITO DIY",
      url: "https://yemaproyectos.com/kit-cuadrito-diy"
    }
  ];

  const titulos = document.querySelectorAll("h2, h3");

  secciones.forEach(function (seccion) {
    titulos.forEach(function (titulo) {
      if (titulo.textContent.trim() === seccion.titulo) {
        const carruselContenedor = titulo.parentElement?.nextElementSibling;

        if (carruselContenedor) {
          const verTodosLink = document.createElement("a");
          verTodosLink.href = seccion.url;
          verTodosLink.textContent = "Ver todos";
          verTodosLink.style.display = "block";
          verTodosLink.style.textAlign = "center";
          verTodosLink.style.marginTop = "10px";
          verTodosLink.style.fontSize = "16px";
          verTodosLink.style.fontWeight = "500";
          verTodosLink.style.color = "#C04C2C";
          verTodosLink.style.textDecoration = "underline";
          verTodosLink.style.fontFamily = "'Josefin Sans', sans-serif";
          verTodosLink.style.cursor = "pointer";

          carruselContenedor.insertAdjacentElement("afterend", verTodosLink);
        }
      }
    });
  });
});
</script>

<script>
document.addEventListener("DOMContentLoaded", function () {
  const path = window.location.pathname;
  const esNumeros = path.includes("kit-para-pintar-por-numeros");
  const esCuadritos = path.includes("kit-cuadrito-diy");

  const footer = document.querySelector("footer");

  if (esNumeros && footer && !document.querySelector("#volver-home-numeros")) {
    const boton = document.createElement("a");
    boton.id = "volver-home-numeros";
    boton.href = "/";
    boton.textContent = "Ir a la página principal";
    boton.style.display = "block";
    boton.style.textAlign = "center";
    boton.style.marginTop = "40px";
    boton.style.fontSize = "16px";
    boton.style.fontWeight = "500";
    boton.style.color = "#C04C2C";
    boton.style.textDecoration = "underline";
    boton.style.fontFamily = "'Josefin Sans', sans-serif";
    boton.style.cursor = "pointer";
    footer.insertAdjacentElement("beforebegin", boton);
  }

  if (esCuadritos && footer && !document.querySelector("#volver-home-cuadritos")) {
    const boton = document.createElement("a");
    boton.id = "volver-home-cuadritos";
    boton.href = "/";
    boton.textContent = "Ir a la página principal";
    boton.style.display = "block";
    boton.style.textAlign = "center";
    boton.style.marginTop = "40px";
    boton.style.fontSize = "16px";
    boton.style.fontWeight = "500";
    boton.style.color = "#C04C2C";
    boton.style.textDecoration = "underline";
    boton.style.fontFamily = "'Josefin Sans', sans-serif";
    boton.style.cursor = "pointer";
    footer.insertAdjacentElement("beforebegin", boton);
  }
});
</script>

<script>
document.addEventListener("DOMContentLoaded", function () {
  const path = window.location.pathname;
  const esNumeros = path.includes("kit-para-pintar-por-numeros");

  if (esNumeros && !document.querySelector("#hero-seccion-yema")) {
    const esperaHero = setInterval(() => {
      const contenedorVisible = document.querySelector(".category-feed");

      if (contenedorVisible) {
        clearInterval(esperaHero);

        const hero = document.createElement("section");
        hero.id = "hero-seccion-yema";
        hero.style.width = "100vw";
        hero.style.margin = "0";
        hero.style.padding = "0";
        hero.style.boxSizing = "border-box";

        const img = document.createElement("img");
        img.src = "https://d22fxaf9t8d39k.cloudfront.net/b38960ea3ed68c3c187581a02723acc990b44e6076b004be728f025310d54ddd361730.png";
        img.alt = "Hero - Kit para pintar por números";
        img.style.width = "100%";
        img.style.height = "auto";
        img.style.display = "block";
        img.style.margin = "0 auto";
        img.style.borderRadius = "0";
        img.style.maxWidth = "100%";
        img.style.boxShadow = "none";

        hero.appendChild(img);
        contenedorVisible.insertAdjacentElement("beforebegin", hero);
      }
    }, 200);
  }
});
</script>
