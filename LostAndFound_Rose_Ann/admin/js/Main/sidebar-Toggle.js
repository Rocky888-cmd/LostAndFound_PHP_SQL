/* =====================
          SIDEBAR TOGGLE
       ===================== */
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("closed");
}

/* =====================
   SHOW ONLY CLICKED MENU
===================== */
function showSection(id, element) {
    // hide all sections
    document.querySelectorAll(".section").forEach(sec => {
        sec.classList.remove("active");
    });

    // remove active menu
    document.querySelectorAll(".sidebar li").forEach(li => {
        li.classList.remove("active");
    });

    // show selected
    document.getElementById(id).classList.add("active");
    element.classList.add("active");
}