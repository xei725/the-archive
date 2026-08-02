(() => {
  const root = document.querySelector(".photo-entrance");
  const hotspotLayer = document.querySelector(".photo-entrance__hotspots");
  const hotspots = window.ENTRANCE_HOTSPOTS;

  if (!root || !hotspotLayer || !Array.isArray(hotspots)) return;

  let leaving = false;

  hotspots.forEach((hotspot) => {
    const button = document.createElement("button");
    button.className = "photo-entrance__hotspot";
    button.type = "button";
    button.dataset.hotspot = hotspot.id;
    button.setAttribute("aria-label", hotspot.label);
    button.style.left = `${hotspot.x}%`;
    button.style.top = `${hotspot.y}%`;
    button.style.width = `${hotspot.width}%`;
    button.style.height = `${hotspot.height}%`;

    button.addEventListener("click", () => {
      if (leaving) return;
      leaving = true;
      root.classList.add("photo-entrance--leaving");

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => {
        window.location.assign(hotspot.href);
      }, reducedMotion ? 20 : 680);
    });

    hotspotLayer.append(button);
  });
})();
