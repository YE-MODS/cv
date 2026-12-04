// Loads editable content from Firebase (Firestore). If anything fails, the static content already in the page stays.
(function(){
  var C = window.FIREBASE || {};
  if (!C.apiKey || !C.projectId) return;
  var BASE = "https://firestore.googleapis.com/v1/projects/" + C.projectId + "/databases/(default)/documents";
  var KEY = "?key=" + encodeURIComponent(C.apiKey);
  function val(v){ return v.stringValue !== undefined ? v.stringValue : v.integerValue !== undefined ? parseInt(v.integerValue, 10) : v.doubleValue !== undefined ? v.doubleValue : v.booleanValue; }
  function list(col){
    var c = new AbortController(), t = setTimeout(function(){ c.abort(); }, 5000);
    return fetch(BASE + "/" + col + KEY + "&pageSize=300", { signal: c.signal }).then(function(r){
      clearTimeout(t); if (!r.ok) throw new Error(r.status); return r.json();
    }).then(function(j){
      return (j.documents || []).map(function(d){ var o = { id: d.name.split("/").pop() }; for (var k in (d.fields || {})) o[k] = val(d.fields[k]); return o; });
    });
  }
  function one(path){
    var c = new AbortController(), t = setTimeout(function(){ c.abort(); }, 5000);
    return fetch(BASE + path + KEY, { signal: c.signal }).then(function(r){
      clearTimeout(t);
      if (r.status === 404) return null;
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }
  function bySort(a, b){ return (a.sort || 0) - (b.sort || 0); }

  // ---- maintenance mode: a switch in admin swaps the site for a notice ----
  function showMaint(ar, en){
    var wrap = document.createElement("div"); wrap.className = "maint";
    var box = document.createElement("div"); box.className = "maint-box";
    function paint(){
      box.innerHTML = "";
      var h = document.createElement("h2"); h.textContent = lang === "ar" ? "الموقع تحت التحديث" : "Site under maintenance";
      var d = document.createElement("p");
      var msg = (lang === "ar" ? ar : en) || "";
      d.textContent = msg || (lang === "ar" ? "بحدّث الموقع وهيرجع قريب. آسف على الإزعاج." : "I am updating the site and will be back shortly.");
      var wa = document.createElement("a"); wa.className = "pill solid"; wa.href = "https://wa.me/" + ((window.CONTACT && CONTACT.whatsapp) || "201033838648");
      wa.textContent = lang === "ar" ? "كلّمني على واتساب" : "Message me on WhatsApp";
      var em = document.createElement("a"); em.className = "pill"; em.href = "mailto:" + ((window.CONTACT && CONTACT.email) || "youssef3brahim@gmail.com");
      em.textContent = lang === "ar" ? "بريد" : "Email";
      var b = document.createElement("button"); b.type = "button"; b.className = "maint-lang";
      b.textContent = lang === "ar" ? "EN" : "AR";
      b.onclick = function(){ setLang(lang === "ar" ? "en" : "ar"); paint(); };
      var row = document.createElement("div"); row.className = "maint-actions";
      row.appendChild(wa); row.appendChild(em); row.appendChild(b);
      box.appendChild(h); box.appendChild(d); box.appendChild(row);
    }
    paint(); wrap.appendChild(box); document.body.appendChild(wrap);
    document.documentElement.classList.add("is-maint");
  }
  one("/settings/site").then(function(j){
    var f = (j && j.fields) || {};
    if (f.maintenance && f.maintenance.booleanValue === true){
      showMaint(f.msg_ar && f.msg_ar.stringValue, f.msg_en && f.msg_en.stringValue);
    }
  }).catch(function(){});


  // ---- optional email copy of every contact message (see config.js) ----
  function mailCopy(m){
    if (!C.notifyKey) return;
    var fd = new FormData();
    fd.append("access_key", C.notifyKey);
    fd.append("subject", "New message from your site: " + m.name);
    fd.append("from_name", "Youssef Ebrahim site");
    fd.append("name", m.name);
    fd.append("email", m.email);
    fd.append("message", m.message);
    fd.append("botcheck", "");
    fetch("https://api.web3forms.com/submit", { method: "POST", body: fd }).catch(function(){});
  }

  window.sendToServer = function(m){
    var id = ""; var ch = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    for (var i = 0; i < 20; i++) id += ch[Math.floor(Math.random() * ch.length)];
    var body = { writes: [{
      update: { name: "projects/" + C.projectId + "/databases/(default)/documents/messages/" + id, fields: {
        name: { stringValue: m.name }, email: { stringValue: m.email }, message: { stringValue: m.message },
        lang: { stringValue: m.lang || "" }, read: { booleanValue: false } } },
      updateTransforms: [{ fieldPath: "createdAt", setToServerValue: "REQUEST_TIME" }],
      currentDocument: { exists: false }
    }] };
    return fetch("https://firestore.googleapis.com/v1/projects/" + C.projectId + "/databases/(default)/documents:commit?key=" + encodeURIComponent(C.apiKey),
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(function(r){ if (!r.ok) throw new Error(r.status); mailCopy(m); });
  };

  var NS = "http://www.w3.org/2000/svg";
  var ART = [
    '<rect x="14" y="14" width="172" height="112" rx="14" class="a-line"/><rect x="28" y="28" width="70" height="46" rx="8" class="a-fill"/><path d="M28 88h110M28 102h72" class="a-stroke"/><circle cx="150" cy="52" r="22" class="a-dot"/><path d="M140 52h20M150 42v20" class="a-ink"/>',
    '<path d="M70 40L30 70l40 30M130 40l40 30-40 30" class="a-stroke thick"/><path d="M112 28L88 112" class="a-dot-stroke"/>',
    '<rect x="68" y="10" width="64" height="120" rx="14" class="a-line"/><rect x="78" y="26" width="44" height="14" rx="4" class="a-fill"/><rect x="78" y="48" width="44" height="30" rx="6" class="a-dot"/><rect x="78" y="86" width="20" height="26" rx="5" class="a-fill"/><rect x="102" y="86" width="20" height="26" rx="5" class="a-fill"/>'
  ];
  function el(tag, cls, attrs){ var e = document.createElement(tag); if (cls) e.className = cls; for (var k in (attrs||{})) e.setAttribute(k, attrs[k]); return e; }
  function norm(svg){ svg.querySelectorAll(".a-line,.a-stroke,.a-dot-stroke,.a-ink").forEach(function(x){ x.setAttribute("pathLength","1"); }); }
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function excerpt(s){
    s = String(s || "").replace(/\s+/g, " ").trim();
    return s.length > 150 ? s.slice(0, 147) + "…" : s;
  }
  function fmtDate(d){
    if (!d) return "";
    var t = new Date(d);
    if (isNaN(t.getTime())) return String(d);
    try { return t.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "short", day: "numeric" }); }
    catch(e){ return String(d).slice(0, 10); }
  }

  // ---- project images: fetched only when the tile is near the screen ----
  var shotIO = null;
  if ("IntersectionObserver" in window){
    shotIO = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ shotIO.unobserve(e.target); loadShot(e.target, e.target.dataset.pid); } });
    }, { rootMargin: "300px" });
  }
  function loadShot(tile, id){
    one("/images/" + encodeURIComponent(id)).then(function(j){
      var d = j && j.fields && j.fields.data ? j.fields.data.stringValue : "";
      if (!d) return;
      var h = tile.querySelector("h3");
      var img = el("img", "shot", { loading: "lazy", decoding: "async", alt: h ? h.textContent : "" });
      img.src = d;
      var art = tile.querySelector(".art");
      if (art) art.parentNode.replaceChild(img, art); else tile.insertBefore(img, h);
    }).catch(function(){});
  }


  // ---- tips: search box, category filter, and the post cards ----
  var P = { box: null, posts: [], q: "", cat: "", input: null, chips: null };
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function postTitle(p){ return lang === "ar" ? (p.title_ar || p.title_en || "") : (p.title_en || p.title_ar || ""); }
  function postBody(p){ return lang === "ar" ? (p.body_ar || p.body_en || "") : (p.body_en || p.body_ar || ""); }
  function todayStr(){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function isPublic(p){
    if (p.published === false) return false;
    var d = String(p.date || "").slice(0, 10);
    return !(d && d > todayStr());
  }
  var coverIO = null;
  if ("IntersectionObserver" in window){
    coverIO = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ coverIO.unobserve(e.target); loadCover(e.target, e.target.dataset.pid); } });
    }, { rootMargin: "300px" });
  }
  function loadCover(card, id){
    if (!card || card.dataset.cov) return;
    card.dataset.cov = "1";
    one("/images/" + encodeURIComponent(id)).then(function(j){
      var d = j && j.fields && j.fields.data ? j.fields.data.stringValue : "";
      if (!d) return;
      var img = el("img", "pcover", { loading: "lazy", decoding: "async", alt: "" });
      img.src = d;
      card.insertBefore(img, card.firstChild);
    }).catch(function(){});
  }
  function postCatKey(p){ return String(p.cat_en || p.cat_ar || "").trim(); }
  function postCatLabel(p){ return lang === "ar" ? (p.cat_ar || p.cat_en || "") : (p.cat_en || p.cat_ar || ""); }
  function mountPosts(box, rows){
    P.box = box; P.posts = rows;
    var bar = el("div", "postbar");
    var input = el("input", "postsearch", { type: "search", autocomplete: "off", spellcheck: "false" });
    var chips = el("div", "postchips");
    bar.appendChild(input); bar.appendChild(chips);
    box.parentNode.insertBefore(bar, box);
    P.input = input; P.chips = chips;
    input.addEventListener("input", function(){ P.q = input.value.trim().toLowerCase(); drawPosts(); });
    drawPosts();
    var prev = window.setLang;
    window.setLang = function(l){ if (prev) prev(l); if (P.box) drawPosts(); };
  }
  function drawPosts(){
    var ar = lang === "ar";
    P.input.placeholder = ar ? "دوّر في المقالات…" : "Search posts…";
    P.input.setAttribute("aria-label", ar ? "بحث في المقالات" : "Search posts");

    var seen = {}, cats = [];
    P.posts.forEach(function(p){ var k = postCatKey(p); if (k && !seen[k]){ seen[k] = 1; cats.push({ k: k, label: postCatLabel(p) }); } });
    if (cats.length){
      var h = '<button type="button" class="chip' + (P.cat ? "" : " on") + '" data-cat="">' + (ar ? "الكل" : "All") + "</button>";
      cats.forEach(function(c){ h += '<button type="button" class="chip' + (P.cat === c.k ? " on" : "") + '" data-cat="' + esc(c.k) + '">' + esc(c.label) + "</button>"; });
      P.chips.innerHTML = h;
      P.chips.hidden = false;
      P.chips.querySelectorAll("button").forEach(function(b){ b.onclick = function(){ P.cat = b.getAttribute("data-cat") || ""; drawPosts(); }; });
    } else {
      P.chips.innerHTML = ""; P.chips.hidden = true; P.cat = "";
    }

    var q = P.q;
    var list = P.posts.filter(function(p){
      if (!isPublic(p)) return false;
      if (P.cat && postCatKey(p) !== P.cat) return false;
      if (!q) return true;
      var hay = [p.title_ar, p.title_en, p.body_ar, p.body_en].join(" ").toLowerCase();
      return hay.indexOf(q) > -1;
    });
    if (!list.length){
      P.box.innerHTML = '<p class="muted">' + (ar ? "مفيش مقالات بالبحث ده." : "No posts match that search.") + "</p>";
      return;
    }
    P.box.innerHTML = "";
    list.forEach(function(p){
      var a = el("a", "post", { href: "post.html?id=" + encodeURIComponent(p.id) });
      var cat = postCatLabel(p);
      if (cat){ var c = el("span", "pcat"); c.textContent = cat; a.appendChild(c); }
      var b = el("b"); b.textContent = postTitle(p);
      var tm = el("time"); tm.textContent = fmtDate(p.date);
      if (p.date) tm.setAttribute("datetime", String(p.date).slice(0, 10));
      var ex = el("span", "excerpt"); ex.textContent = excerpt(postBody(p));
      var more = el("span", "more"); more.textContent = ar ? "اقرأ المقال ←" : "Read the post →";
      a.appendChild(b); a.appendChild(tm); a.appendChild(ex); a.appendChild(more);
      a.dataset.pid = p.id;
      P.box.appendChild(a);
      if (coverIO) coverIO.observe(a); else loadCover(a, p.id);
    });
  }

  Promise.all([
    list("texts").catch(function(){ return []; }),
    list("projects").then(function(x){ return x.sort(bySort); }).catch(function(){ return null; }),
    list("skills").then(function(x){ return x.sort(bySort); }).catch(function(){ return null; }),
    list("posts").then(function(x){ return x.sort(function(a, b){ return String(b.date || "").localeCompare(String(a.date || "")) || bySort(a, b); }); }).catch(function(){ return null; }),
    list("logos").then(function(x){ return x.sort(bySort); }).catch(function(){ return null; })
  ]).then(function(r){
    var texts = r[0], projects = r[1], skills = r[2], posts = r[3], logos = r[4];
    texts.forEach(function(x){ if (x.en) T.en[x.id] = x.en; if (x.ar) T.ar[x.id] = x.ar; });

    if (projects && projects.length){
      var box = document.querySelector(".bento"); box.innerHTML = "";
      projects.forEach(function(p, i){
        var k = "pj" + p.id;
        T.en[k + "_t"] = p.title_en || p.title_ar || ""; T.ar[k + "_t"] = p.title_ar || p.title_en || "";
        T.en[k + "_d"] = p.desc_en || p.desc_ar || ""; T.ar[k + "_d"] = p.desc_ar || p.desc_en || "";
        var a = el("article", "tile t" + (i % 3 + 1) + " reveal");
        var idx = el("span", "idx"); idx.textContent = pad(i + 1);
        var svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "art"); svg.setAttribute("viewBox", "0 0 200 140"); svg.setAttribute("aria-hidden", "true");
        svg.innerHTML = ART[i % 3]; norm(svg);
        var h = el("h3", "", { "data-i18n": k + "_t" }), d = el("p", "", { "data-i18n": k + "_d" });
        a.appendChild(idx); a.appendChild(svg); a.appendChild(h); a.appendChild(d); box.appendChild(a);
        a.dataset.pid = p.id;
        a.addEventListener("pointermove", function(e){ var b = a.getBoundingClientRect(); a.style.setProperty("--mx",(e.clientX-b.left)+"px"); a.style.setProperty("--my",(e.clientY-b.top)+"px"); a.classList.add("glow"); });
        ["pointerleave","pointerup","pointercancel"].forEach(function(n){ a.addEventListener(n, function(){ a.classList.remove("glow"); }); });
        io.observe(a);
        if (shotIO) shotIO.observe(a); else loadShot(a, p.id);
      });
    }

    if (skills && skills.length){
      var ul = document.querySelector(".stack"); ul.innerHTML = "";
      skills.forEach(function(s){
        var v = Math.max(0, Math.min(100, parseInt(s.level, 10) || 0));
        var li = el("li", "reveal in");
        var n = el("span", "name"); n.textContent = s.name;
        var bar = el("span", "bar", { role: "progressbar", "aria-label": s.name, "aria-valuenow": v, "aria-valuemin": 0, "aria-valuemax": 100 });
        var i = document.createElement("i"); i.style.setProperty("--v", v + "%"); bar.appendChild(i);
        var p = el("span", "pct"); p.textContent = v; var sm = document.createElement("small"); sm.textContent = "%"; p.appendChild(sm);
        li.appendChild(n); li.appendChild(bar); li.appendChild(p); ul.appendChild(li);
      });
      var track = document.querySelector(".track-m"); track.innerHTML = "";
      for (var c = 0; c < 2; c++){
        var sq = el("div", "seq");
        skills.forEach(function(s){ var sp = document.createElement("span"); sp.textContent = s.name; var ic = document.createElement("i"); ic.textContent = "✦"; sq.appendChild(sp); sq.appendChild(ic); });
        track.appendChild(sq);
      }
    }
    if (posts && posts.length){
      var pbox = document.getElementById("posts");
      var livePosts = posts.filter(isPublic);
      if (pbox && livePosts.length) mountPosts(pbox, livePosts);
    }

    if (logos && logos.length){
      var lbox = document.getElementById("logos");
      if (lbox){
        lbox.innerHTML = "";
        logos.forEach(function(l){
          var li = document.createElement("li");
          if (l.img){ var im = el("img", "", { loading: "lazy", decoding: "async", alt: l.name || "" }); im.src = l.img; li.appendChild(im); }
          if (l.name){ var sp = el("span", "", { "data-i18n": "lg" + l.id }); T.en["lg" + l.id] = l.name; T.ar["lg" + l.id] = l.name; sp.textContent = l.name; li.appendChild(sp); }
          lbox.appendChild(li);
        });
      }
    }

    setLang(lang);
    // safety: reveal anything already on screen if the scroll observer has not fired yet
    setTimeout(function(){
      document.querySelectorAll(".bento .tile:not(.in)").forEach(function(t){
        var r = t.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0) t.classList.add("in");
      });
    }, 1200);
  }).catch(function(){});

  // ---- simple visitor counter (Firestore doc stats/visits, one count per browser per day) ----
  var VISITS_MIN = 20; // hide the footer number until the site has this many visits
  (function(){
    var box = document.getElementById("visits"), num = document.getElementById("vcount");
    if (!box || !num) return;
    var today = new Date().toISOString().slice(0, 10), key = "cv_visit_" + C.projectId, seen = false;
    try { seen = localStorage.getItem(key) === today; } catch(e){}
    function show(n){
      if (!n || n < VISITS_MIN) return;
      num.textContent = Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-US");
      box.hidden = false;
    }
    one("/stats/visits").then(function(j){
      var cur = j && j.fields && j.fields.count ? parseInt(j.fields.count.integerValue || j.fields.count.doubleValue || 0, 10) : 0;
      if (!j) { if (seen) return; }
      show(cur + (seen ? 0 : 1));
      if (seen) return;
      try { localStorage.setItem(key, today); } catch(e){}
      var w = cur
        ? { update: { name: "projects/" + C.projectId + "/databases/(default)/documents/stats/visits", fields: { count: { integerValue: String(cur + 1) } } }, updateMask: { fieldPaths: ["count"] }, currentDocument: { exists: true } }
        : { update: { name: "projects/" + C.projectId + "/databases/(default)/documents/stats/visits", fields: { count: { integerValue: "1" } } }, updateMask: { fieldPaths: ["count"] }, currentDocument: { exists: false } };
      fetch("https://firestore.googleapis.com/v1/projects/" + C.projectId + "/databases/(default)/documents:commit?key=" + encodeURIComponent(C.apiKey),
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ writes: [w] }) }).catch(function(){});
    }).catch(function(){});
  })();
})();