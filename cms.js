// Loads editable content from Firebase (Firestore). If anything fails, the static content already in the page stays.
(function(){
  var C = window.FIREBASE || {};
  if (!C.apiKey || !C.projectId) return;
  var BASE = "https://firestore.googleapis.com/v1/projects/" + C.projectId + "/databases/(default)/documents";
  function val(v){ return v.stringValue !== undefined ? v.stringValue : v.integerValue !== undefined ? parseInt(v.integerValue, 10) : v.doubleValue !== undefined ? v.doubleValue : v.booleanValue; }
  function list(col){
    var c = new AbortController(), t = setTimeout(function(){ c.abort(); }, 5000);
    return fetch(BASE + "/" + col + "?pageSize=300&key=" + encodeURIComponent(C.apiKey), { signal: c.signal }).then(function(r){
      clearTimeout(t); if (!r.ok) throw new Error(r.status); return r.json();
    }).then(function(j){
      return (j.documents || []).map(function(d){ var o = { id: d.name.split("/").pop() }; for (var k in (d.fields || {})) o[k] = val(d.fields[k]); return o; });
    });
  }
  function bySort(a, b){ return (a.sort || 0) - (b.sort || 0); }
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
      .then(function(r){ if (!r.ok) throw new Error(r.status); });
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

  Promise.all([
    list("texts").catch(function(){ return []; }),
    list("projects").then(function(x){ return x.sort(bySort); }).catch(function(){ return null; }),
    list("skills").then(function(x){ return x.sort(bySort); }).catch(function(){ return null; })
  ]).then(function(r){
    var texts = r[0], projects = r[1], skills = r[2];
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
        a.addEventListener("pointermove", function(e){ var b = a.getBoundingClientRect(); a.style.setProperty("--mx",(e.clientX-b.left)+"px"); a.style.setProperty("--my",(e.clientY-b.top)+"px"); a.classList.add("glow"); });
        ["pointerleave","pointerup","pointercancel"].forEach(function(n){ a.addEventListener(n, function(){ a.classList.remove("glow"); }); });
        io.observe(a);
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
    setLang(lang);
    // safety: reveal anything already on screen if the scroll observer has not fired yet
    setTimeout(function(){
      document.querySelectorAll(".bento .tile:not(.in)").forEach(function(t){
        var r = t.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0) t.classList.add("in");
      });
    }, 1200);
  }).catch(function(){});
})();
