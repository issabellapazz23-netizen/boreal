(function () {
  var S = window.SITE;
  var P = window.PRODUCTS;
  var KEY = "boreal-cart";
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { cart = []; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function money(n) { return "$" + new Intl.NumberFormat("es-CO").format(n); }
  function wa(t) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(t); }
  function byId(id) { return P.filter(function (p) { return p.id === id; })[0]; }

  var iconSearch = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>';
  var iconBag = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>';

  document.getElementById("site-header").innerHTML =
    '<header class="top"><div class="wrap bar">' +
    '<a class="logo" href="index.html" aria-label="' + S.name + '"><img src="assets/img/logo.png" alt="' + S.name + '" height="46"></a>' +
    '<nav class="menu"><a href="index.html">Inicio</a><a href="catalogo.html">Catálogo</a><a href="#contacto">Contacto</a></nav>' +
    '<div class="tools"><button type="button" id="btn-search" aria-label="Buscar">' + iconSearch + '</button>' +
    '<button type="button" id="btn-cart" aria-label="Carrito">' + iconBag + '<span id="cart-count" hidden></span></button></div></div>' +
    '<form class="searchbar" id="searchbar" action="catalogo.html" hidden><div class="wrap"><input type="search" name="q" placeholder="Buscar productos" aria-label="Buscar productos"><button class="btn" type="submit">Buscar</button></div></form></header>' +
    '<div class="overlay" id="overlay" hidden></div>' +
    '<aside class="drawer" id="drawer" aria-label="Carrito" hidden>' +
    '<div class="drawer-head"><h2>Tu carrito</h2><button type="button" id="cart-close" aria-label="Cerrar carrito">×</button></div>' +
    '<p class="empty" id="cart-empty">Tu carrito está vacío. <a href="catalogo.html">Ver catálogo</a></p>' +
    '<ul id="cart-items"></ul>' +
    '<div class="drawer-foot" id="cart-foot"><p class="total"><span>Total</span><strong id="cart-total"></strong></p>' +
    '<a class="btn" id="cart-checkout" target="_blank" rel="noopener" href="#">Finalizar pedido por WhatsApp</a></div></aside>';

  document.getElementById("site-footer").innerHTML =
    '<footer class="foot"><div class="wrap foot-grid">' +
    '<div><h2>' + S.footerTitle + '</h2><p>' + S.footerText + '</p></div>' +
    '<div><a href="catalogo.html">Buscar</a></div>' +
    '<div id="contacto"><h2>' + S.contactTitle + '</h2><p>' + S.city + '</p>' +
    '<a class="btn" target="_blank" rel="noopener" href="' + wa(S.generalMessage) + '">' + S.whatsappLabel + '</a>' +
    '<a class="btn btn-line" target="_blank" rel="noopener" href="https://instagram.com/' + S.instagram + '">@' + S.instagram + '</a>' +
    '<a class="btn btn-line" target="_blank" rel="noopener" href="https://www.tiktok.com/@' + S.tiktok + '">TikTok @' + S.tiktok + '</a></div>' +
    '</div><div class="wrap foot-base"><span>© ' + new Date().getFullYear() + ' ' + S.name + '</span></div></footer>';

  var drawer = document.getElementById("drawer");
  var overlay = document.getElementById("overlay");

  function openCart() { drawer.hidden = false; overlay.hidden = false; }
  function closeCart() { drawer.hidden = true; overlay.hidden = true; }

  function render() {
    cart = cart.filter(function (i) { return byId(i.id); });
    var list = document.getElementById("cart-items");
    var total = 0;
    var count = 0;
    var lines = [];
    list.innerHTML = "";
    cart.forEach(function (i) {
      var p = byId(i.id);
      total += p.price * i.qty;
      count += i.qty;
      lines.push("- " + i.qty + " x " + p.name + " (" + money(p.price * i.qty) + ")");
      var li = document.createElement("li");
      li.innerHTML = '<img alt=""><div><strong></strong><span></span><div class="qty"><button type="button" aria-label="Quitar uno">−</button><b></b><button type="button" aria-label="Agregar uno">+</button></div></div><button type="button" class="rm" aria-label="Eliminar">×</button>';
      li.querySelector("img").src = p.image;
      li.querySelector("strong").textContent = p.name;
      li.querySelector("span").textContent = money(p.price);
      li.querySelector("b").textContent = i.qty;
      var btns = li.querySelectorAll("button");
      btns[0].addEventListener("click", function () { i.qty = Math.max(1, i.qty - 1); save(); render(); });
      btns[1].addEventListener("click", function () { i.qty += 1; save(); render(); });
      btns[2].addEventListener("click", function () { cart = cart.filter(function (x) { return x !== i; }); save(); render(); });
      list.appendChild(li);
    });
    document.getElementById("cart-empty").hidden = cart.length > 0;
    document.getElementById("cart-foot").hidden = cart.length === 0;
    document.getElementById("cart-total").textContent = money(total);
    document.getElementById("cart-checkout").href = wa(S.orderIntro + "\n" + lines.join("\n") + "\nTotal: " + money(total));
    var badge = document.getElementById("cart-count");
    badge.hidden = count === 0;
    badge.textContent = count;
  }

  document.getElementById("btn-cart").addEventListener("click", openCart);
  document.getElementById("cart-close").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCart(); });
  document.getElementById("btn-search").addEventListener("click", function () {
    var bar = document.getElementById("searchbar");
    bar.hidden = !bar.hidden;
    if (!bar.hidden) bar.querySelector("input").focus();
  });

  window.Cart = {
    add: function (id, qty) {
      var found = cart.filter(function (i) { return i.id === id; })[0];
      if (found) found.qty += qty; else cart.push({ id: id, qty: qty });
      save();
      render();
      openCart();
    }
  };
  window.Util = { money: money, wa: wa, byId: byId };
  render();
})();
