(function () {
  var P = window.PRODUCTS;
  var S = window.SITE;
  var U = window.Util;
  var page = document.body.dataset.page;
  var params = new URLSearchParams(location.search);

  function card(p) {
    return '<a class="pcard" href="producto.html?id=' + p.id + '"><img loading="lazy" src="' + p.image + '" alt="' + p.name.replace(/"/g, "&quot;") + '"><h3>' + p.name + "</h3><p>" + U.money(p.price) + "</p></a>";
  }

  if (page === "home") {
    document.getElementById("home-grid").innerHTML = P.slice(0, 4).map(card).join("");
  }

  if (page === "catalog") {
    var grid = document.getElementById("grid");
    var count = document.getElementById("count");
    var sort = document.getElementById("sort");
    var panel = document.getElementById("filter-panel");
    var q = (params.get("q") || "").toLowerCase();
    var cat = params.get("cat") || "";
    var cats = [];
    P.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });

    function draw() {
      var list = P.filter(function (p) {
        return (!cat || p.category === cat) && (!q || p.name.toLowerCase().indexOf(q) !== -1);
      });
      var s = sort.value;
      list.sort(function (a, b) {
        if (s === "za") return b.name.localeCompare(a.name);
        if (s === "min") return a.price - b.price;
        if (s === "max") return b.price - a.price;
        return a.name.localeCompare(b.name);
      });
      count.textContent = list.length + (list.length === 1 ? " producto" : " productos");
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="none">No encontramos productos con esa búsqueda.</p>';
    }

    function drawChips() {
      panel.innerHTML = "";
      [""].concat(cats).forEach(function (c) {
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = c || "Todo";
        b.setAttribute("aria-pressed", String(c === cat));
        b.addEventListener("click", function () { cat = c; drawChips(); draw(); });
        panel.appendChild(b);
      });
    }

    document.getElementById("filter-btn").addEventListener("click", function () { panel.hidden = !panel.hidden; });
    sort.addEventListener("change", draw);
    drawChips();
    draw();
  }

  if (page === "product") {
    var p = U.byId(params.get("id"));
    var box = document.getElementById("product");
    if (!p) {
      box.innerHTML = '<p class="none">No encontramos este producto. <a href="catalogo.html">Volver al catálogo</a></p>';
    } else {
      document.title = p.name + " | " + S.name;
      var feats = p.features.map(function (f) { return "<li><strong>" + f[0] + ":</strong> " + f[1] + "</li>"; }).join("");
      box.innerHTML =
        '<div class="pimg"><img src="' + p.image + '" alt="' + p.name.replace(/"/g, "&quot;") + '"></div>' +
        '<div class="pinfo"><small>' + S.name.toUpperCase() + "</small><h1>" + p.name + "</h1>" +
        '<p class="price">' + U.money(p.price) + "</p>" +
        '<label for="qty">Cantidad</label><div class="qty qty-big"><button type="button" id="minus" aria-label="Quitar uno">−</button><input id="qty" type="number" min="1" value="1" inputmode="numeric"><button type="button" id="plus" aria-label="Agregar uno">+</button></div>' +
        '<button type="button" class="btn btn-block" id="add">Agregar al carrito</button>' +
        '<a class="btn btn-soft btn-block" id="buy" target="_blank" rel="noopener" href="#">Comprar ahora</a>' +
        '<div class="desc"><h2>Descripción</h2><p>' + p.intro + "</p>" +
        (feats ? "<p><strong>Características principales:</strong></p><ul>" + feats + "</ul>" : "") + "</div></div>";
      var qty = document.getElementById("qty");
      function val() { return Math.max(1, parseInt(qty.value, 10) || 1); }
      document.getElementById("minus").addEventListener("click", function () { qty.value = Math.max(1, val() - 1); });
      document.getElementById("plus").addEventListener("click", function () { qty.value = val() + 1; });
      document.getElementById("add").addEventListener("click", function () { window.Cart.add(p.id, val()); });
      document.getElementById("buy").addEventListener("click", function () {
        this.href = U.wa(S.buyNowIntro + " " + val() + " x " + p.name + " (" + U.money(p.price * val()) + ")");
      });
    }
  }
})();
