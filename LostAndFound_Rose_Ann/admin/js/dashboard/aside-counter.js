fetch("data/items.json")
  .then(res => res.json())
  .then(items => {

    const lostCount = items.filter(i => i.status === "lost").length;
    const foundCount = items.filter(i => i.status === "found").length;
    const pendingCount = items.filter(i => i.status === "pending").length;
    const allCount = items.length || 1; // prevent divide by zero

    /* COUNTS */
    document.getElementById("main-cardLostCount").textContent = lostCount;
    document.getElementById("main-cardFoundCount").textContent = foundCount;
    document.getElementById("main-cardPendingCount").textContent = pendingCount;
    document.getElementById("main-cardAllCount").textContent = allCount;

    /* PERCENTAGES */
    const lostPercent = Math.round((lostCount / allCount) * 100);
    const foundPercent = Math.round((foundCount / allCount) * 100);
    const pendingPercent = Math.round((pendingCount / allCount) * 100);

    document.getElementById("lostPercent").textContent = `${lostPercent}%`;
    document.getElementById("foundPercent").textContent = `${foundPercent}%`;
    document.getElementById("pendingPercent").textContent = `${pendingPercent}%`;
    document.getElementById("allPercent").textContent = `100%`;

  })
  .catch(err => console.error("Failed to load items.json", err));
