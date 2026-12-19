(() => {
  const catalog = Array.isArray(window.RUFLIX_CATALOG) ? window.RUFLIX_CATALOG : [];
  const grid = document.getElementById("movieGrid");
  const search = document.getElementById("searchInput");
  const count = document.getElementById("resultsCount");
  const genreRow = document.getElementById("genreRow");
  const empty = document.getElementById("emptyState");
  const sort = document.getElementById("sortSelect");
  let activeType = "Tous";
  let activeGenre = "Tous";
  let selected = null;

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const genres = ["Tous", ...new Set(catalog.map(x => x.genre).filter(Boolean))];

  function makeCard(item, index) {
    const card = document.createElement("article");
    card.className = `movie-card accent-${item.accent || "blue"}`;
    card.innerHTML = `
      <button class="poster-button" type="button" aria-label="Détails de ${esc(item.title)}">
        <div class="poster-art">
          <div class="poster-glow"></div><span class="poster-number">${String(index + 1).padStart(2, "0")}</span>
          <span class="poster-symbol">${item.type === "Série" ? "▤" : "▶"}</span>
          <div class="poster-title">${esc(item.title)}</div>
          <span class="poster-label">${esc(item.label || item.genre || item.type)}</span>
        </div>
        <span class="card-play">▶</span>
      </button>
      <div class="card-info"><div class="card-title-row"><h3>${esc(item.title)}</h3><span>${esc(item.year)}</span></div><p>${esc(item.genre)} <i>•</i> ${esc(item.type)}</p></div>`;
    card.querySelector("button").addEventListener("click", () => openDetails(item));
    return card;
  }

  function render() {
    const term = search.value.trim().toLocaleLowerCase("fr");
    let items = catalog.filter(item => {
      const matchesType = activeType === "Tous" || item.type === activeType;
      const matchesGenre = activeGenre === "Tous" || item.genre === activeGenre;
      const haystack = `${item.title} ${item.genre} ${item.description} ${item.type}`.toLocaleLowerCase("fr");
      return matchesType && matchesGenre && haystack.includes(term);
    });
    if (sort.value === "title") items.sort((a,b) => a.title.localeCompare(b.title, "fr"));
    if (sort.value === "year") items.sort((a,b) => b.year - a.year);
    grid.innerHTML = "";
    items.forEach((item, i) => grid.appendChild(makeCard(item, i)));
    count.textContent = `${items.length} contenu${items.length > 1 ? "s" : ""}`;
    empty.classList.toggle("hidden", items.length > 0);
    grid.classList.toggle("hidden", items.length === 0);
  }

  function renderGenres() {
    genreRow.innerHTML = "";
    genres.forEach(genre => {
      const btn = document.createElement("button");
      btn.className = `genre-chip${activeGenre === genre ? " active" : ""}`;
      btn.textContent = genre;
      btn.addEventListener("click", () => { activeGenre = genre; renderGenres(); render(); });
      genreRow.appendChild(btn);
    });
  }

  function openDetails(item) {
    selected = item;
    document.getElementById("modalArt").className = `modal-art accent-${item.accent || "blue"}`;
    document.getElementById("modalArt").innerHTML = `<span class="modal-art-symbol">${item.type === "Série" ? "▤" : "▶"}</span><span class="modal-art-title">${esc(item.title)}</span>`;
    document.getElementById("modalType").textContent = item.type.toUpperCase();
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalMeta").textContent = [item.year, item.genre, item.duration, item.rating].filter(Boolean).join("  •  ");
    document.getElementById("modalDescription").textContent = item.description || "Aucune description disponible.";
    document.getElementById("licenseNote").textContent = item.license || "Vérifie les droits de diffusion avant publication.";
    const play = document.getElementById("playBtn");
    play.disabled = !item.videoUrl;
    play.textContent = item.videoUrl ? "▶ Regarder" : "Vidéo à configurer";
    document.getElementById("detailModal").classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
    if (id === "playerModal") {
      const video = document.getElementById("videoPlayer");
      video.pause(); video.removeAttribute("src"); video.load();
    }
    if ([...document.querySelectorAll(".modal-backdrop")].every(el => el.classList.contains("hidden"))) document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.close)));
  document.querySelectorAll(".modal-backdrop").forEach(backdrop => backdrop.addEventListener("click", e => {
    if (e.target === backdrop) closeModal(backdrop.id);
  }));
  document.getElementById("playBtn").addEventListener("click", () => {
    if (!selected?.videoUrl) return;
    closeModal("detailModal");
    document.getElementById("playerTitle").textContent = selected.title;
    const video = document.getElementById("videoPlayer");
    video.src = selected.videoUrl;
    document.getElementById("playerModal").classList.remove("hidden");
    document.body.classList.add("modal-open");
    video.play().catch(() => {});
  });

  document.querySelectorAll("[data-filter]").forEach(btn => btn.addEventListener("click", () => {
    activeType = btn.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b.dataset.filter === activeType));
    document.querySelectorAll(".filter-tab").forEach(b => b.classList.toggle("selected", b.dataset.filter === activeType));
    render();
    document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
  }));
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  document.getElementById("resetBtn").addEventListener("click", () => {
    search.value = ""; activeType = "Tous"; activeGenre = "Tous"; sort.value = "featured";
    document.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b.dataset.filter === "Tous"));
    document.querySelectorAll(".filter-tab").forEach(b => b.classList.toggle("selected", b.dataset.filter === "Tous"));
    renderGenres(); render();
  });
  document.getElementById("exploreBtn").addEventListener("click", () => document.getElementById("catalogue").scrollIntoView({behavior:"smooth"}));
  document.getElementById("aboutBtn").addEventListener("click", () => {
    document.getElementById("aboutModal").classList.remove("hidden"); document.body.classList.add("modal-open");
  });
  document.getElementById("menuToggle").addEventListener("click", () => document.querySelector(".main-nav").classList.toggle("nav-open"));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") document.querySelectorAll(".modal-backdrop:not(.hidden)").forEach(m => closeModal(m.id));
  });
  document.getElementById("yearNow").textContent = new Date().getFullYear();
  renderGenres(); render();
})();
