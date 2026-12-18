(function () {
  "use strict";
  document.addEventListener(
    "error",
    function (event) {
      const img = event.target;
      if (!(img instanceof HTMLImageElement) || !img.dataset.title) return;

      const fallback = document.createElement("span");
      fallback.className = "cover-fallback" + (img.closest(".detail-cover") ? " large" : "");
      const label = document.createElement("span");
      label.textContent = img.dataset.title;
      fallback.appendChild(label);
      img.replaceWith(fallback);
    },
    true
  );

  
  const filterInput = document.getElementById("filter");
  const bookItems = document.querySelectorAll("#book-list .book");
  const noMatch = document.getElementById("no-match");

  if (filterInput && bookItems.length) {
    filterInput.addEventListener("input", function () {
      const term = filterInput.value.trim().toLowerCase();
      let visible = 0;

      bookItems.forEach(function (item) {
        const match = item.dataset.search.includes(term);
        item.hidden = !match;
        if (match) visible++;
      });

      if (noMatch) noMatch.hidden = visible !== 0;
    });
  }


  document.querySelectorAll("form[data-confirm]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      if (!window.confirm(form.dataset.confirm)) event.preventDefault();
    });
  });

  const rating = document.getElementById("rating");
  const ratingOut = document.getElementById("rating-out");
  if (rating && ratingOut) {
    rating.addEventListener("input", function () {
      ratingOut.textContent = rating.value;
    });
  }


  const isbnInput = document.getElementById("isbn");
  const preview = document.getElementById("cover-preview");

  function showPreview() {
    const isbn = isbnInput.value.replace(/[^0-9Xx]/g, "");
    preview.textContent = "";

    if (isbn.length < 10) {
      preview.innerHTML = '<span class="cover-fallback large"><span>Enter an ISBN</span></span>';
      return;
    }

    const img = document.createElement("img");
    img.alt = "Cover preview";
    img.dataset.title = document.getElementById("title").value || "No cover found";
    img.src = "https://covers.openlibrary.org/b/isbn/" + isbn + "-L.jpg?default=false";
    preview.appendChild(img);
  }

  if (isbnInput && preview) {
    let timer;
    isbnInput.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(showPreview, 400); 
    });
    if (isbnInput.value) showPreview(); 
  }
})();
