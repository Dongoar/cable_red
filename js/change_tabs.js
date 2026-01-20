/* change_tabs.js
   - Cambia entre secciones: #information-section y #images-section
   - Cambia imagen principal al hacer click en miniaturas (toExchangeImage)
   - Modal para ver imágenes en grande (viewImage / closeModal)
*/

(function () {
  "use strict";

  function $(sel) {
    return document.querySelector(sel);
  }

  // Tabs
  function initTabs() {
    const productTab = $("#product-tab");
    const imagesTab = $("#images-tab");

    const infoSection = $("#information-section");
    const imagesSection = $("#images-section");

    if (!productTab || !imagesTab || !infoSection || !imagesSection) return;

    function setActiveTab(tab) {
      const activeClasses = ["bg-blue-600", "text-white"];
      const inactiveClasses = ["bg-gray-100", "text-gray-700"];

      // Reset
      productTab.classList.remove(...activeClasses);
      imagesTab.classList.remove(...activeClasses);
      productTab.classList.add(...inactiveClasses);
      imagesTab.classList.add(...inactiveClasses);

      if (tab === "product") {
        productTab.classList.add(...activeClasses);
        productTab.classList.remove(...inactiveClasses);

        infoSection.classList.remove("hidden");
        imagesSection.classList.add("hidden");
      } else {
        imagesTab.classList.add(...activeClasses);
        imagesTab.classList.remove(...inactiveClasses);

        imagesSection.classList.remove("hidden");
        infoSection.classList.add("hidden");
      }
    }

    // Default
    setActiveTab("product");

    productTab.addEventListener("click", function () {
      setActiveTab("product");
    });

    imagesTab.addEventListener("click", function () {
      setActiveTab("images");
    });

    // Exponer para que otros scripts puedan forzar el tab
    window.__setActiveTab = setActiveTab;
  }

  // ====== Funciones globales ======

  // Cambia la imagen principal tomando el src de la miniatura
  window.toExchangeImage = function (thumbImg) {
    const mainImg = document.getElementById("img_main");
    if (!mainImg || !thumbImg) return;

    const src = thumbImg.getAttribute("src") || thumbImg.src;
    if (!src) return;

    mainImg.src = src;
  };

  // Abre modal y muestra imagen
  window.viewImage = function (src) {
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("modal-image");

    if (!modal || !modalImg) return;

    const finalSrc = src || (document.getElementById("img_main")?.src ?? "");
    if (!finalSrc) return;

    modalImg.src = finalSrc;
    modal.classList.remove("hidden");

    // Cerrar con Escape
    function onEsc(e) {
      if (e.key === "Escape") window.closeModal();
    }
    document.addEventListener("keydown", onEsc, { once: true });
  };

  // Cierra modal
  window.closeModal = function () {
    const modal = document.getElementById("image-modal");
    const modalImg = document.getElementById("modal-image");

    if (!modal) return;

    modal.classList.add("hidden");
    if (modalImg) modalImg.src = "";
  };

  // Cerrar modal al hacer click en el fondo oscuro
  document.addEventListener("click", function (e) {
    const modal = document.getElementById("image-modal");
    if (!modal || modal.classList.contains("hidden")) return;

    if (e.target === modal) {
      window.closeModal();
    }
  });

  // Init
  document.addEventListener("DOMContentLoaded", function () {
    initTabs();
  });
})();
