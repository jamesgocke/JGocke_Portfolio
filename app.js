(function () {
  "use strict";
  var P = window.PROJECTS || [];
  var S = window.SITE || {};
  // Filters: industries first, then the kind of work. A project can sit in more than one industry.
  var INDS = [["Fashion", "Fashion"], ["Beauty", "Beauty"], ["Food & drink", "Food & drink"], ["Music", "Music"]];
  var CATS = [["Activation", "Activations"], ["Brand launch", "Brand launches"], ["Brand collab", "Brand collabs"], ["Event", "Events"], ["YouTube series", "YouTube series"]];
  function matches(p, f) { return f === "All" || p.category === f || (p.industry || []).indexOf(f) >= 0; }
  var state = { filter: "All", view: "grid" };
  // Bunny Stream: turn a video ID into its poster, silent preview loop and HLS stream.
  function bunnify(o) {
    if (!o || !o.bunny || !S.bunnyHost) return o;
    var base = "https://" + S.bunnyHost.replace(/^https?:\/\//, "").replace(/\/$/, "") + "/" + o.bunny + "/";
    return Object.assign({}, o, {
      poster: o.poster || base + "thumbnail.jpg",
      preview: o.preview || base + "preview_hq.mp4",
      video: o.video || base + "playlist.m3u8"
    });
  }
  P = P.map(function (p) { var b = bunnify(p); b.cuts = (b.cuts || []).map(bunnify); return b; });
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (id) { return document.getElementById(id); };
  var lastFocus = null;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function num(i) { return String(i + 1).padStart(2, "0"); }
  function isPlaceholder(v) { return !v || /^\[.*\]$/.test(v); }

  // Plays .m3u8 streams in browsers without native HLS (Chrome, Firefox) by loading hls.js once.
  var hlsLoading = null;
  function setSource(video, url) {
    if (!url) return;
    if (/\.m3u8(\?|$)/.test(url) && !video.canPlayType("application/vnd.apple.mpegurl")) {
      hlsLoading = hlsLoading || new Promise(function (resolve) {
        var s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js";
        s.onload = resolve;
        document.head.appendChild(s);
      });
      hlsLoading.then(function () {
        if (!window.Hls || !window.Hls.isSupported()) return;
        var h = new window.Hls();
        h.loadSource(url);
        h.attachMedia(video);
      });
    } else {
      video.src = url;
    }
  }

  // Grid previews play only while on screen, and never when Reduce Motion is on.
  var observer = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting && !reduceMotion.matches) {
        if (!v.dataset.loaded) { setSource(v, v.dataset.src); v.dataset.loaded = "1"; }
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      } else { v.pause(); }
    });
  }, { threshold: 0.25 }) : null;
  reduceMotion.addEventListener && reduceMotion.addEventListener("change", function () {
    document.querySelectorAll(".frame video").forEach(function (v) { if (reduceMotion.matches) v.pause(); });
  });

  function playIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 40 40"); svg.setAttribute("class", "play"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = '<circle cx="20" cy="20" r="19" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M16 13 L28 20 L16 27 Z" fill="#fff"/>';
    return svg;
  }

  function frame(p, i) {
    var f = el("div", { class: "frame" });
    if (p.preview) {
      if (p.poster) f.appendChild(el("img", { src: p.poster, alt: "", loading: "lazy" }));
      var v = el("video", { muted: "", loop: "", playsinline: "", preload: "none", "aria-hidden": "true" });
      v.muted = true;
      if (p.poster) v.poster = p.poster;
      v.dataset.src = p.preview;
      // If the preview loop is missing, fall back to the still.
      v.addEventListener("error", function () { if (observer) observer.unobserve(v); v.remove(); });
      f.appendChild(v);
      if (observer) observer.observe(v); else setSource(v, p.preview);
    } else if (p.poster) {
      f.appendChild(el("img", { src: p.poster, alt: "", loading: "lazy" }));
    } else {
      f.appendChild(playIcon());
    }
    f.appendChild(el("span", { class: "num", text: num(i) }));
    f.appendChild(el("span", { class: "ratio", text: "9:16" }));
    return f;
  }

  function work() { return P.filter(function (p) { return !p.featured; }); }
  function visible() { return P.map(function (p, i) { return { p: p, i: i }; }).filter(function (x) { return !x.p.featured && matches(x.p, state.filter); }); }

  function renderFilters() {
    var box = $("filters"); box.innerHTML = "";
    function pill(c) {
      var count = work().filter(function (p) { return matches(p, c[0]); }).length;
      if (!count) return;
      var b = el("button", { type: "button", "aria-pressed": String(state.filter === c[0]) }, [document.createTextNode(c[1]), el("span", { text: String(count) })]);
      b.addEventListener("click", function () { state.filter = c[0]; render(); });
      box.appendChild(b);
    }
    pill(["All", "All"]);
    INDS.forEach(pill);
    box.appendChild(el("span", { class: "sep", "aria-hidden": "true" }));
    CATS.forEach(pill);
  }

  function renderGrid() {
    var g = $("grid"); g.innerHTML = "";
    visible().forEach(function (x) {
      var b = el("a", { class: "card", href: "#" + x.p.slug, "aria-label": "Open " + x.p.title }, [
        frame(x.p, work().indexOf(x.p)),
        el("div", {}, [el("div", { class: "t", text: x.p.title }), el("div", { class: "m", text: (isPlaceholder(x.p.client) ? "" : x.p.client + " · ") + x.p.category })])
      ]);
      g.appendChild(b);
    });
  }

  function renderIndex() {
    var r = $("index-rows"); r.innerHTML = "";
    visible().forEach(function (x) {
      r.appendChild(el("a", { class: "row idx", href: "#" + x.p.slug }, [
        el("span", { class: "n", text: num(work().indexOf(x.p)) }),
        el("span", { class: "t", text: x.p.title }),
        el("span", { class: "hide", text: isPlaceholder(x.p.client) ? "" : x.p.client }),
        el("span", { class: "hide wide", text: x.p.category })
      ]));
    });
  }

  function render() {
    renderFilters();
    document.querySelectorAll(".toggle button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === state.view)); });
    $("grid").hidden = state.view !== "grid";
    $("index").hidden = state.view !== "index";
    if (state.view === "grid") renderGrid(); else renderIndex();
  }

  function openProject(i) {
    var p = P[i]; if (!p) return closeProject();
    if ($("project").hidden) lastFocus = document.activeElement;
    $("p-num").textContent = p.featured ? "Reel" : num(work().indexOf(p));
    $("p-total").textContent = work().length;
    $("p-title").textContent = p.title;
    $("p-brief").textContent = p.brief; $("p-brief").hidden = isPlaceholder(p.brief);
    // Description: one or more short paragraphs.
    var desc = [].concat(p.description || []).filter(function (t) { return !isPlaceholder(t); });
    var dw = $("p-desc"); dw.innerHTML = "";
    desc.forEach(function (t) { dw.appendChild(el("p", { text: t })); });
    dw.hidden = !desc.length;
    var loc = [p.venue, p.place].filter(function (t) { return !isPlaceholder(t); }).join(", ");
    // The four key details sit above the description; the rest sit below it.
    function fill(id, fields) {
      var dl = $(id); dl.innerHTML = "";
      fields.forEach(function (f) { if (!isPlaceholder(f[1])) dl.appendChild(el("div", {}, [el("dt", { text: f[0] }), el("dd", { text: f[1] })])); });
      dl.hidden = !dl.children.length;
    }
    fill("p-fields", [["Client", p.client], ["Category", p.category], ["Role", p.role], ["Location", loc]]);
    fill("p-more", [["Agency", p.agency], ["Year", p.year], ["Shot on", p.gear], ["Result", p.result]]);
    // Credits: { name, role, ig }. With an Instagram handle the name links to their profile.
    var cr = $("p-credits"); cr.innerHTML = "";
    (p.collaborators || []).forEach(function (c) {
      if (!c) return;
      var h = (c.ig || "").replace(/^@/, "").replace(/[^A-Za-z0-9._]/g, "");
      if (isPlaceholder(c.name) && !h) return;
      // With no name, the @handle stands in for it.
      var label = isPlaceholder(c.name) ? "@" + h : c.name;
      var who = h ? el("a", { href: "https://www.instagram.com/" + h + "/", rel: "noopener", target: "_blank", text: label }) : el("span", { text: label });
      cr.appendChild(el("li", {}, [el("span", { class: "label", text: c.role || "" }), who, h && !isPlaceholder(c.name) ? el("span", { class: "h", text: "@" + h }) : null]));
    });
    $("p-credits-wrap").hidden = !cr.children.length;
    // Links: { label, url }, like the Instagram post or the brand's recap.
    var lk = $("p-links"); lk.innerHTML = "";
    (p.links || []).forEach(function (l) {
      if (!l || !/^https:\/\//.test(l.url || "")) return;
      lk.appendChild(el("li", {}, [el("a", { href: l.url, rel: "noopener", target: "_blank", text: (l.label || l.url) + " \u2197" })]));
    });
    $("p-links-wrap").hidden = !lk.children.length;
    var v = $("p-video");
    v.pause(); v.removeAttribute("src"); v.load();
    v.poster = p.poster || "";
    $("p-ph").hidden = !!(p.video || p.poster);
    if (p.video) setSource(v, p.video);
    var cuts = $("p-cuts"); cuts.innerHTML = "";
    (p.cuts || []).forEach(function (c, ci) {
      var b = el("button", { type: "button", class: "frame", "aria-label": "Play cut " + (ci + 1) });
      if (c.poster) b.appendChild(el("img", { src: c.poster, alt: "" })); else b.appendChild(playIcon());
      b.addEventListener("click", function () { v.poster = c.poster || ""; setSource(v, c.video); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); });
      cuts.appendChild(b);
    });
    $("p-cuts-wrap").hidden = !(p.cuts && p.cuts.length);
    $("project").hidden = false;
    document.body.style.overflow = "hidden";
    document.title = p.title + " · " + (S.name || "Portfolio");
    $("project").scrollTop = 0;
    $("p-close").focus();
    $("p-share").textContent = "Copy link";
    openProject.current = p.featured ? -1 : work().indexOf(p);
  }

  function closeProject() {
    var v = $("p-video"); v.pause();
    $("project").hidden = true;
    document.body.style.overflow = "";
    document.title = (S.name || "Portfolio") + " | NYC event videographer for brand activations";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function route() {
    var slug = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
    var i = P.findIndex(function (p) { return p.slug === slug; });
    if (i >= 0) return openProject(i);
    if (!$("project").hidden) closeProject();
  }
  function go(i) { var W = work(); location.hash = "#" + W[(i + W.length) % W.length].slug; }

  // Site copy
  $("site-name").textContent = S.name || "";
  $("site-tagline").textContent = S.tagline || "";
  $("about-title").textContent = S.tagline || "";
  $("headline").textContent = S.headline || "";
  $("about-text").textContent = S.about || "";
  $("work-count").textContent = work().length;
  var clients = work().reduce(function (all, p) { return all.concat(isPlaceholder(p.client) ? [] : p.client.split(", ")); }, []).concat(S.extraClients || []).filter(function (c, i, a) { return !isPlaceholder(c) && a.indexOf(c) === i; });
  $("clients").textContent = clients.length ? "Selected clients: " + clients.join(", ") + "." : "";
  if (!isPlaceholder(S.gear)) { $("gear").textContent = "Kit: " + S.gear; $("gear").hidden = false; }
  $("subline").textContent = S.subline || ""; $("subline").hidden = !S.subline;
  // Trust line: brands first, then the agencies James worked through.
  var agencies = work().map(function (p) { return p.agency; }).filter(function (c, i, a) { return !isPlaceholder(c) && c !== "Direct" && a.indexOf(c) === i; });
  var brands = (S.trustBrands || clients).slice(0, 12);
  $("trust").textContent = (S.trackRecord ? S.trackRecord + " " : "") + (brands.length ? "Clients include " + brands.join(", ") + ". " : "") + (agencies.length ? "Agency partners include " + agencies.join(" and ") + "." : "");
  $("agency-line").textContent = S.agencyLine || ""; $("agency-line").hidden = !S.agencyLine;
  var reel = P.filter(function (p) { return p.featured; })[0];
  if (reel) { $("reel-link").href = "#" + reel.slug; $("reel-link").hidden = false; }
  if (S.email) { $("email-link").href = "mailto:" + S.email; $("email-link").textContent = S.email; }
  if (S.instagram) { $("ig-link").href = "https://www.instagram.com/" + S.instagram + "/"; $("ig-link").textContent = "@" + S.instagram; }
  $("copyright").textContent = "© " + new Date().getFullYear() + " " + (S.name || "");

  document.querySelectorAll(".toggle button").forEach(function (b) { b.addEventListener("click", function () { state.view = b.dataset.view; render(); }); });
  $("p-close").addEventListener("click", function () { try { history.pushState("", "", location.pathname + location.search); } catch (e) { location.hash = "work"; } route(); });
  $("p-prev").addEventListener("click", function () { go(openProject.current - 1); });
  $("p-next").addEventListener("click", function () { go(openProject.current + 1); });
  $("p-share").addEventListener("click", function () {
    var btn = this;
    function copy() { if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { btn.textContent = "Link copied"; }).catch(function () {}); }
    if (navigator.share && matchMedia("(pointer: coarse)").matches) navigator.share({ title: document.title, url: location.href }).catch(copy);
    else copy();
  });
  document.addEventListener("keydown", function (e) {
    if ($("project").hidden) return;
    if (e.key === "Escape") $("p-close").click();
    if (e.key === "ArrowRight") go(openProject.current + 1);
    if (e.key === "ArrowLeft") go(openProject.current - 1);
  });
  window.addEventListener("hashchange", route);

  render();
  route();
})();
