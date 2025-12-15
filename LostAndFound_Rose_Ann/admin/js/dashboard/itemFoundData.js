document.addEventListener("DOMContentLoaded", () => {

  const listEl = document.getElementById("itemsfoundList");
  const countEl = document.getElementById("foundItemCount");
  const filterEl = document.getElementById("foundCategoryFilter");
  const claimsEl = document.getElementById("pendingClaimsList");

  if (!listEl || !claimsEl) return;

  let allFoundItems = [];
  let allItems = [];
  let allClaims = [];

  /* =====================
     TIME FORMATTER
  ===================== */
  function formatTime(ts) {
    const diff = Date.now() - ts;
    const h = Math.floor(diff / 3600000);
    if (h < 1) return "Just now";
    if (h < 24) return `${h} hours ago`;
    return new Date(ts).toLocaleDateString();
  }

  /* =====================
     FETCH DATA ONCE
  ===================== */
  Promise.all([
    fetch("data/items.json").then(r => r.json()),
    fetch("data/claims.json").then(r => r.json())
  ])
  .then(([items, claims]) => {
    allItems = items;
    allClaims = claims;

    // FOUND ITEMS
    allFoundItems = items
      .filter(i => i.status === "found")
      .sort((a, b) => b.time - a.time);

    countEl.textContent = allFoundItems.length;
    renderFound(allFoundItems);

    // CLAIMS
    renderClaims(allItems, allClaims);
  })
  .catch(err => console.error("Failed to load data:", err));

  /* =====================
     FILTER FOUND ITEMS
  ===================== */
  filterEl.addEventListener("change", () => {
    const val = filterEl.value;
    const filtered = val === "all"
      ? allFoundItems
      : allFoundItems.filter(i => i.caregories === val);
    renderFound(filtered);
  });

  /* =====================
     RENDER FOUND ITEMS
  ===================== */
  function renderFound(items) {
    listEl.innerHTML = "";

    items.forEach(item => {
      listEl.insertAdjacentHTML("beforeend", `
        <div class="found-row">

          <img class="found-thumb" src="${item.image}">

          <div class="found-info">
            <h4>${item.title}</h4>
            <p>Found at ${item.location}</p>
            <span class="found-time">${formatTime(item.time)}</span>
          </div>

          <div class="found-meta">
            <span class="tag ${item.caregories.toLowerCase()}">${item.caregories}</span>
            <span class="claims">
              ${allClaims.filter(c => c.itemId === item.id).length} Claims
            </span>
            <i class="fa-solid fa-chevron-right"></i>
          </div>

        </div>
      `);
    });
  }

  /* =====================
     RENDER CLAIMS (ALL)
  ===================== */
  function renderClaims(items, claims) {
    claimsEl.innerHTML = "";

    claims.forEach(claim => {
      const item = items.find(i => i.id === claim.itemId);
      if (!item) return;

      claimsEl.insertAdjacentHTML("beforeend", `
        <div class="claim-card">

          <div class="claim-user">
            <img src="${claim.claimant.profileUrl}">
            <div>
              <strong>${claim.claimant.fullName}</strong>
              
              <span>${formatTime(claim.claimTime)}</span>
            </div>

            
          </div>

          <p style="padding: 10px">Claims ${item.title} ${item.description} </p>

          <div class="claim-actions">
            <button class="approve-btn"
              onclick="approveClaim('${claim.claimId}')">
              Approve
            </button>
            <button class="review-btn"
              onclick="reviewClaim('${claim.claimId}')">
              Review
            </button>
          </div>

        </div>
      `);
    });
  }

});
