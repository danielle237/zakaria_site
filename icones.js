// Une icône dessinée pour chaque service (remplace les emojis).
(() => {
  const goutte = (x, y) => `<path class="a" d="M${x} ${y}c2 3 3 4.500 3 6a3 3 0 0 1-6 0c0-1.500 1-3 3-6z"/>`;
  const eclat = (x, y) => `<path class="a" d="M${x} ${y}l1.500 3.500L${x + 5} ${y + 5}l-3.500 1.500L${x} ${y + 10}l-1.500-3.500L${x - 5} ${y + 5}l3.500-1.500z"/>`;
  const I = {
    "Maisons": '<path d="M6 23L24 8l18 15M11 20v20h26V20M20 40V29h8v11"/>' + eclat(39, 4),
    "Piscines": '<path d="M14 30V11a4 4 0 0 1 8 0M30 30V11a4 4 0 0 1 8 0M14 17h16M14 24h16"/><path class="a" d="M4 36q5-5 10 0t10 0 10 0 10 0M4 43q5-5 10 0t10 0 10 0 10 0"/>',
    "Restaurants": '<path d="M12 6v11a5 5 0 0 0 10 0V6M17 6v36M36 42V6c-6 3-8 10-8 20h8"/>',
    "Fauteuils et canapés": '<path d="M11 24v-9a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v9M5 25a4 4 0 0 1 8 0v5h22v-5a4 4 0 0 1 8 0v12H5zM10 37v4M38 37v4"/>',
    "Vitres": '<rect x="6" y="7" width="28" height="34" rx="2"/><path d="M20 7v34M6 24h28"/><path class="a" d="M27 17l16-6M35 14l5 13M37 27h6"/>',
    "Panneaux solaires": '<path d="M9 22h26l6 18H3zM22 22l1 18M7 31h31M22 40v4"/><circle class="a" cx="37" cy="10" r="4"/><path class="a" d="M37 2v2M37 16v2M29 10h2M43 10h2M31 4l2 2M43 4l-2 2"/>',
    "Bureaux": '<rect x="9" y="8" width="30" height="21" rx="2"/><path d="M4 36h40M9 36v7M39 36v7M24 29v7"/>' + eclat(31, 12),
    "Marbre": '<path d="M9 9h30v30H9z"/><path class="a" d="M9 30l9-6 3-8 8-3 3-4M21 16l6 10 1 8 6 5M27 26l12-4"/>',
    "Vitres en hauteur": '<path d="M7 44V5h20v39M13 12h2M19 12h2M13 20h2M19 20h2M13 28h2M19 28h2"/><path class="a" d="M36 3v18M31 30h11M32 21h8v9"/><circle cx="36" cy="25" r="1"/>',
    "Après travaux": '<path d="M7 29a17 17 0 0 1 34 0M19 13v10M29 13v10M4 30h40v6H4z"/>',
    "Déménagement": '<path d="M3 12h26v23H3zM29 20h9l7 8v7H29"/><circle class="a" cx="11" cy="37" r="4"/><circle class="a" cx="36" cy="37" r="4"/>',
    "Après une fête": '<path d="M6 42l10-26 16 16zM12 27l9 9"/><path class="a" d="M25 16c0-6 4-8 8-10M31 23c5-3 9-1 12-4M35 33h7M20 7v3M41 10l-2 2"/>',
    "Cuisine en profondeur": '<path d="M9 21h30v17a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4zM5 21h38M18 16h12"/><path class="a" d="M17 11q-3-3 0-7M31 11q-3-3 0-7"/>',
    "Salles de bain": '<path d="M5 26h38v4a10 10 0 0 1-10 10H15A10 10 0 0 1 5 30zM10 26V11a5 5 0 0 1 10 0M13 40l-2 4M35 40l2 4"/>' + goutte(22, 14),
    "Parties communes": '<path d="M5 41h9v-9h9v-9h9v-9h11"/><path class="a" d="M8 27L31 5h9"/>',
    "Commerces": '<path d="M7 19v23h34V19M4 19l4-12h32l4 12zM14 42V29h9v13"/><path class="a" d="M4 19q5 7 10 0q5 7 10 0q5 7 10 0q5 7 10 0"/>',
    "Locations de vacances": '<path d="M24 14v28M7 42h34"/><path class="a" d="M5 22a19 16 0 0 1 38 0q-5-4-9.500 0q-4.500-4-9.500 0q-5-4-9.500 0q-4.500-4-9.500 0"/>',
    "Matelas, tapis et moquettes": '<rect x="4" y="22" width="40" height="14" rx="4"/><path d="M8 36v5M40 36v5M9 22v-5h13v5"/><path class="a" d="M10 29h2M20 29h2M30 29h2"/>' + eclat(34, 6),
    "Intérieur de voiture": '<path d="M5 34V25l5-2 5-11h18l5 11 5 2v9zM10 23h28M10 34v6h6v-6M32 34v6h6v-6"/><path class="a" d="M10 28h6M32 28h6"/>',
    "Terrasses et façades basses": '<path d="M4 16h17l5 5M10 16v13l7-2v-11M26 21l5 4M3 43h42"/><path class="a" d="M34 27l8 1M33 30l6 7M31 31v8"/>',
    "Climatiseurs": '<rect x="4" y="8" width="40" height="18" rx="4"/><path d="M10 20h28M34 14h4"/><path class="a" d="M14 31q-4 5 0 11M24 31q-4 5 0 11M34 31q-4 5 0 11"/>',
    "Écoles et salles de prière": '<path d="M24 5L4 15l20 10 20-10zM12 20v13q12 9 24 0V20"/><path class="a" d="M44 15v15"/>',
    "Abonnements": '<rect x="6" y="9" width="36" height="33" rx="4"/><path d="M6 18h36M15 5v8M33 5v8"/><path class="a" d="M17 31a7 7 0 0 1 12-4l2 2M31 23v6h-6M31 32a7 7 0 0 1-12 4l-2-2M17 40v-6h6"/>'
  };
  const svg = nom => `<svg class="ico" viewBox="0 0 48 48" aria-hidden="true">${I[nom]}</svg>`;
  document.querySelectorAll("#services .carte").forEach(carte => {
    const nom = carte.querySelector("h3").textContent;
    const place = carte.querySelector(".icone, :scope > span");
    if (I[nom] && place) { place.innerHTML = svg(nom); place.classList.add("icone"); }
  });
})();
