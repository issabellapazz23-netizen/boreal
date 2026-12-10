(function () {
  var site = window.SITE;
  var products = window.PRODUCTS;
  var active = site.allLabel;

  function wa(text) {
    return "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(text);
  }

  function money(value) {
    return new Intl.NumberFormat(site.locale, {
      style: "currency",
      currency: site.currency,
      maximumFractionDigits: 0
    }).format(value);
  }

  document.querySelectorAll("[data-site]").forEach(function (el) {
    el.textContent = site[el.dataset.site];
  });
  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    el.href = wa(site.generalMessage);
    el.target = "_blank";
    el.rel = "noopener";
  });
  document.querySelectorAll("[data-instagram]").forEach(function (el) {
    el.href = site.instagram;
  });

  var filters = document.getElementById("filters");
  var grid = document.getElementById("grid");

  function renderFilters() {
    var cats = [site.allLabel];
    products.forEach(function (p) {
      if (cats.indexOf(p.category) === -1) cats.push(p.category);
    });
    filters.innerHTML = "";
    cats.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = c;
      b.setAttribute("aria-pressed", String(c === active));
      b.addEventListener("click", function () {
        active = c;
        renderFilters();
        renderGrid();
      });
      filters.appendChild(b);
    });
  }

  function renderGrid() {
    grid.innerHTML = "";
    products
      .filter(function (p) { return active === site.allLabel || p.category === active; })
      .forEach(function (p) {
        var card = document.createElement("article");
        card.className = "card";
        var price = p.price ? money(p.price) : site.noPriceLabel;
        card.innerHTML =
          '<img loading="lazy" alt="">' +
          '<div class="card-body">' +
          "<h3></h3><p></p>" +
          '<div class="card-foot"><strong></strong><a class="btn btn-small" target="_blank" rel="noopener"></a></div>' +
          "</div>";
        var img = card.querySelector("img");
        img.src = p.image;
        img.alt = p.name;
        card.querySelector("h3").textContent = p.name;
        card.querySelector("p").textContent = p.description;
        card.querySelector("strong").textContent = price;
        var a = card.querySelector("a");
        a.textContent = site.orderButton;
        a.href = wa(site.productMessage + p.name);
        grid.appendChild(card);
      });
  }

  var steps = document.getElementById("steps");
  site.steps.forEach(function (s) {
    var li = document.createElement("li");
    li.textContent = s;
    steps.appendChild(li);
  });

  renderFilters();
  renderGrid();
})();
