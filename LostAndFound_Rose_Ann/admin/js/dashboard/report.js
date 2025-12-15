document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     LOST / FOUND TOGGLE
  ===================== */
  document.querySelectorAll(".type-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".report-card");

      card.querySelectorAll(".type-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const type = btn.dataset.type;
      card.querySelector("#itemType").value = type;

      const formTitle = card.querySelector("#formTitle");
      const locationInput = card.querySelector("#locationInput");
      const dateLabel = card.querySelector("#dateLabel");

      if (type === "lost") {
        formTitle.textContent = "Post a Lost Item";
        locationInput.placeholder = "Where was it lost?";
        dateLabel.textContent = "Date Lost";
      } else {
        formTitle.textContent = "Post a Found Item";
        locationInput.placeholder = "Where was it found?";
        dateLabel.textContent = "Date Found";
      }
    });
  });

  /* =====================
     IMAGE UPLOAD (PER FORM)
  ===================== */
  document.querySelectorAll(".report-card").forEach(card => {
    const imageInput = card.querySelector("#itemImage");
    const imageUpload = card.querySelector("#imageUpload");
    const imagePreview = card.querySelector("#imagePreview");

    imageUpload.addEventListener("click", () => imageInput.click());

    imageInput.addEventListener("change", () => {
      const file = imageInput.files[0];
      if (!file) return;

      if (!["image/png", "image/jpeg"].includes(file.type)) {
        alert("Only PNG or JPG allowed");
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("Image must be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        imagePreview.src = reader.result;
        imagePreview.style.display = "block";
      };
      reader.readAsDataURL(file);
    });
  });

  /* =====================
     SUBMIT FORM
  ===================== */
  // document.querySelectorAll(".submit-btn").forEach(btn => {
  //   btn.addEventListener("click", e => {
  //     e.preventDefault();

  //     const form = btn.closest(".report-card");
  //     const data = new FormData();

  //     data.append("status", "lost");
  //     data.append("type", form.querySelector("#itemType").value);
  //     data.append("title", form.querySelector("#itemTitle").value);
  //     data.append("category", form.querySelector("#category").value);
  //     data.append("description", form.querySelector("#description").value);
  //     data.append("location", form.querySelector("#locationInput").value);
  //     data.append("email", form.querySelector("input[type=email]").value);

  //     const textInputs = form.querySelectorAll("input[type=text]");
  //     data.append("phone", textInputs[textInputs.length - 1].value);

  //     const image = form.querySelector("#itemImage").files[0];
  //     if (image) data.append("image", image);

  //     fetch("api/items/add_item.php", {
  //       method: "POST",
  //       body: data
  //     })
  //       .then(res => res.json())
  //       .then(res => {
  //         if (res.success) {
  //           alert("Item posted successfully!");
  //           form.reset();
  //           form.querySelector("#imagePreview").style.display = "none";
  //         } else {
  //           alert(res.error || "Failed to post item");
  //         }
  //       })
  //       .catch(err => {
  //         console.error(err);
  //         alert("Server error");
  //       });
  //   });
  // });
  document.querySelectorAll(".submit-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();

      const form = btn.closest(".report-card");
      const data = new FormData();

      const type = form.querySelector("#itemType").value; // lost | found

      data.append("status", type);
      data.append("title", form.querySelector("#itemTitle").value);
      data.append("caregories", form.querySelector("#category").value);
      data.append("description", form.querySelector("#description").value);
      data.append("location", form.querySelector("#locationInput").value);
      data.append("email", form.querySelector("input[type=email]").value);

      const phoneInput = form.querySelector("input[type=text]");
      data.append("phone", phoneInput ? phoneInput.value : "");

      const image = form.querySelector("#itemImage").files[0];
      if (image) data.append("image", image);

      fetch("api/items/add_item.php", {
        method: "POST",
        body: data
      })
        .then(res => res.json())
        .then(res => {
          if (res.success) {
            alert("✅ Item posted successfully!");

            form.querySelectorAll("input, textarea, select").forEach(el => {
              if (el.type === "file") el.value = "";
              else el.value = "";
            });

            const preview = form.querySelector("#imagePreview");
            if (preview) preview.style.display = "none";
          }

        })
        .catch(err => {
          console.error(err);
          alert("Server error");
        });
    });
  });


});
