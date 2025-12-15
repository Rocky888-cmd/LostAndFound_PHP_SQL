// Admin Dashboard - Lost Items Data Fetching and Rendering
document.addEventListener("DOMContentLoaded", () => {

  const itemsList = document.getElementById("itemsfoundList");
  const lostCountEl = document.getElementById("foundItemCount");

  if (!itemsList) {
    console.error("itemsLostList not found in DOM");
    return;
  }

  function formatTime(ts) {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    const hrs = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    if (hrs < 24) return `${hrs}h ago`;
    if (days === 1) return "yesterday";
    if (days < 7) return `${days} days ago`;
    return new Date(ts).toLocaleDateString();
  }

  fetch("data/items.json")
    .then(res => res.json())
    .then(items => {

      const lostItems = items.filter(i => i.status === "found");
      lostItems.sort((a, b) => b.time - a.time);

      // Counter
      if (lostCountEl) {
        lostCountEl.textContent = lostItems.length;
      }

      itemsList.innerHTML = "";

      lostItems.forEach(item => {
        itemsList.innerHTML += `
          <div class="item-card">

            <div class="item-media">
              <div class="item-top item-top-overlay">
                <span class="item-status ${item.status}">${item.status.toUpperCase()}</span>
                <span class="item-time">${formatTime(item.time)}</span>
              </div>

              <div class="item-image">
                <img src="${item.image}" alt="${item.title}">
              </div>
            </div>

            <div class="item-top">
              <span class="item-title">${item.title}</span>
              <span class="item-tag">${item.caregories}</span>
            </div>

            <div class="item-location">
              <i class="fa-solid fa-location-dot"></i>
              ${item.location}
            </div>

            <div class="item-desc">${item.description}</div>

            <div class="item-footer">
              <img src="${item.profileURL}">
              <span>${item.user}</span>
            </div>

          </div>
        `;
      });
    })
    .catch(err => console.error("Failed to load items.json", err));
});
