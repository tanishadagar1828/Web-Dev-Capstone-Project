const searchForm = document.getElementById("searchForm");
const propertyCards = [...document.querySelectorAll(".property-card")];
const noResults = document.getElementById("noResults");
const searchMessage = document.getElementById("searchMessage");

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const location = document.getElementById("locationInput").value.trim().toLowerCase();
  const price = document.getElementById("priceFilter").value;
  const beds = Number(document.getElementById("bedFilter").value || 0);
  const type = document.getElementById("typeFilter").value;
  let visibleCount = 0;

  propertyCards.forEach((card) => {
    const cardLocation = card.dataset.location;
    const cardPrice = Number(card.dataset.price);
    const cardBeds = Number(card.dataset.beds);
    const cardType = card.dataset.type;

    const matchesLocation = !location || cardLocation.includes(location);
    const matchesBeds = !beds || cardBeds >= beds;
    const matchesType = !type || cardType === type;
    let matchesPrice = true;

    if (price === "under50") matchesPrice = cardPrice < 50;
    if (price === "50to100") matchesPrice = cardPrice >= 50 && cardPrice <= 100;
    if (price === "above100") matchesPrice = cardPrice > 100;

    const showCard = matchesLocation && matchesBeds && matchesType && matchesPrice;
    card.hidden = !showCard;
    if (showCard) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
  searchMessage.textContent = `${visibleCount} property result(s) found.`;
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});
