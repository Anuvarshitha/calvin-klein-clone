// ===== SEARCH FUNCTIONALITY =====
const searchInput = document.getElementById("searchInput");
const productGrid = document.getElementById("productGrid");
const products = productGrid.getElementsByClassName("product-card");

searchInput.addEventListener("keyup", function () {
  const filter = searchInput.value.toLowerCase();

  Array.from(products).forEach(function (product) {
    const title = product.querySelector("h3").textContent.toLowerCase();

    if (title.includes(filter)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
});

// ===== FILTER FUNCTIONALITY ===== 
const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const category = btn.getAttribute("data-category");

    Array.from(products).forEach((product) => {
      if (category === "all" || product.getAttribute("data-category") === category) {
        product.style.display = "block";
      } else {
        product.style.display = "none";
      }
    });

    // Highlight active button
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});
