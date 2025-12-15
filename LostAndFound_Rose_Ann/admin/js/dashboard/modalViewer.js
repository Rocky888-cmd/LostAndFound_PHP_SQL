document.addEventListener("click", (e) => {
  const card = e.target.closest(".item-card");
  if (!card) return;

  const item = JSON.parse(card.dataset.item);

  document.getElementById("modalItemImage").src = item.image;
  document.getElementById("modalItemTitle").textContent = item.title;
  document.getElementById("modalItemLocation").textContent = item.location;
  document.getElementById("modalItemDesc").textContent = item.description;

  const statusEl = document.getElementById("modalItemStatus");
  statusEl.textContent = item.status.toUpperCase();
  statusEl.className = `modal-status ${item.status}`;

  document.getElementById("itemModal").classList.add("show");
});

// CLOSE MODAL
document.getElementById("closeItemModal").onclick = closeModal;
document.getElementById("itemModalOverlay").onclick = closeModal;

function closeModal() {
  document.getElementById("itemModal").classList.remove("show");
}
