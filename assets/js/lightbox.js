import PhotoSwipeLightbox from "./photoswipe/photoswipe-lightbox.esm.js";
import PhotoSwipe from "./photoswipe/photoswipe.esm.js";
import * as params from "@params";

const gallery = document.getElementById("gallery");

if (gallery) {
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children: ".gallery-item",
    showHideAnimationType: "zoom",
    bgOpacity: 1,
    pswpModule: PhotoSwipe,
    imageClickAction: "close",
    closeTitle: params.closeTitle,
    zoomTitle: params.zoomTitle,
    arrowPrevTitle: params.arrowPrevTitle,
    arrowNextTitle: params.arrowNextTitle,
    errorMsg: params.errorMsg,
	//Bande nere
    paddingFn: (viewportSize) => {
      const verticalPadding = window.innerWidth < 600 ? 50 : 60;
      return {
        top: verticalPadding,
        bottom: verticalPadding,
        left: 0,
        right: 0
      };
    }
  });

  lightbox.on("change", () => {
    const target = lightbox.pswp.currSlide?.data?.element?.dataset["pswpTarget"];
    history.replaceState("", document.title, "#" + target);
  });

  lightbox.on("close", () => {
    history.replaceState("", document.title, window.location.pathname);
  });

lightbox.on("uiRegister", () => {
    lightbox.pswp.ui.registerElement({
      name: "portfolio-title",
      order: 9,
      isButton: false,
      appendTo: "wrapper", // <-- Modificato da "bar" a "wrapper"
      onInit: (el, pswp) => {
        pswp.on("change", () => {
          const currElement = pswp.currSlide?.data?.element;
          const title = currElement ? currElement.getAttribute("title") : "";
          el.textContent = "";
          if (title) {
            const span = document.createElement("span");
            span.textContent = title;
            el.appendChild(span);
          }
        });
      }
    });
  });

  lightbox.init();

  if (window.location.hash.substring(1).length > 1) {
    const target = window.location.hash.substring(1);
    const items = gallery.querySelectorAll("a");
    for (let i = 0; i < items.length; i++) {
      if (items[i].dataset["pswpTarget"] === target) {
        lightbox.loadAndOpen(i, { gallery });
        break;
      }
    }
  }
}
