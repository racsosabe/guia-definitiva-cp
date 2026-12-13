// Configuración de MathJax para las fórmulas LaTeX de la guía.
// La extensión pymdownx.arithmatex (en mkdocs.yml) convierte $...$ y $$...$$ en \(...\) y \[...\],
// y MathJax solo procesa los elementos con la clase "arithmatex".
window.MathJax = {
  tex: {
    inlineMath: [["\\(", "\\)"]],
    displayMath: [["\\[", "\\]"]],
    processEscapes: true,
    processEnvironments: true
  },
  options: {
    ignoreHtmlClass: ".*|",
    processHtmlClass: "arithmatex"
  }
};

// Si algún día se activa la navegación instantánea del tema, hay que volver a procesar cada página nueva.
if (typeof document$ !== "undefined") {
  document$.subscribe(function () {
    if (window.MathJax && MathJax.startup && MathJax.typesetPromise) {
      MathJax.startup.output.clearCache();
      MathJax.typesetClear();
      MathJax.texReset();
      MathJax.typesetPromise();
    }
  });
}
