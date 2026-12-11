/* 星辰之家 · COSMIC HOUSE — interactions */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Header ---------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    if (toTop) toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById("navToggle");
  if (navToggle) {
    navToggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Animated numbers ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var duration = 1600;
    var start = null;
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = target * eased;
      el.textContent = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { cio.observe(el); });
    } else {
      counters.forEach(function (el) {
        var d = parseInt(el.getAttribute("data-decimals") || "0", 10);
        var v = parseFloat(el.getAttribute("data-count"));
        el.textContent = d ? v.toFixed(d) : v.toLocaleString("en-US");
      });
    }
  }

  /* ---------- Hero starfield ---------- */
  var canvas = document.getElementById("starfield");
  if (canvas && !reduceMotion) {
    var ctx = canvas.getContext("2d");
    var stars = [];
    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);

    function sizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.min(170, Math.round(w * h / 9000));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.3 + 0.25,
          a: Math.random() * 0.55 + 0.15,
          s: Math.random() * 0.02 + 0.004,
          p: Math.random() * Math.PI * 2
        });
      }
    }

    /* shooting stars */
    var meteors = [];
    var lastMeteor = 0;
    function spawnMeteor() {
      var len = 110 + Math.random() * 150;
      meteors.push({
        x: w * (0.15 + Math.random() * 0.8),
        y: h * (Math.random() * 0.45),
        len: len,
        sp: 7 + Math.random() * 5,
        a: 0.55 + Math.random() * 0.35,
        life: 0,
        max: 70 + Math.random() * 40
      });
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var alpha = st.a + Math.sin(t * 0.0012 + st.p) * 0.18;
        if (alpha < 0.05) alpha = 0.05;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 250, 238, " + alpha + ")";
        ctx.fill();
      }

      if (!lastMeteor) lastMeteor = t;
      if (t - lastMeteor > 5200 + Math.random() * 4200) {
        lastMeteor = t;
        spawnMeteor();
      }

      for (var m = meteors.length - 1; m >= 0; m--) {
        var mt = meteors[m];
        mt.life++;
        mt.x -= mt.sp * 1.35;
        mt.y += mt.sp * 0.52;
        var fade = 1 - mt.life / mt.max;
        if (fade <= 0) { meteors.splice(m, 1); continue; }
        var tx = mt.x + mt.len * 0.93;
        var ty = mt.y - mt.len * 0.36;
        var g = ctx.createLinearGradient(mt.x, mt.y, tx, ty);
        g.addColorStop(0, "rgba(255, 249, 236, " + (mt.a * fade * 0.9) + ")");
        g.addColorStop(0.5, "rgba(231, 201, 143, " + (mt.a * fade * 0.35) + ")");
        g.addColorStop(1, "rgba(231, 201, 143, 0)");
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(mt.x, mt.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(mt.x, mt.y, 1.6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 250, 240, " + (mt.a * fade) + ")";
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    sizeCanvas();
    window.addEventListener("resize", sizeCanvas);
    requestAnimationFrame(draw);
  }

  /* ---------- News filters ---------- */
  var filters = document.querySelectorAll("[data-filter]");
  if (filters.length) {
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filters.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        var cat = btn.getAttribute("data-filter");
        var shown = 0;
        document.querySelectorAll("[data-cat]").forEach(function (card) {
          var match = cat === "all" || card.getAttribute("data-cat") === cat;
          card.classList.toggle("is-hidden", !match);
          if (match) shown++;
        });
        var countEl = document.getElementById("newsCount");
        if (countEl) countEl.textContent = "共 " + shown + " 篇";
      });
    });
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById("signalForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var ok = true;
      required.forEach(function (input) {
        if (!input.value.trim()) {
          input.style.borderColor = "rgba(255,120,120,.7)";
          ok = false;
        } else {
          input.style.borderColor = "";
        }
      });
      if (!ok) return;
      var success = document.getElementById("formSuccess");
      if (success) success.classList.add("show");
      showToast("信号已发出 · 我们会在 3 个工作日内回应");
      form.reset();
      setTimeout(function () {
        if (success) success.classList.remove("show");
      }, 6000);
    });
  }

  /* ---------- Newsletter ---------- */
  document.querySelectorAll("[data-subscribe]").forEach(function (formEl) {
    formEl.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = formEl.querySelector("input");
      if (!input || !input.value.trim()) return;
      showToast("订阅成功 · 下个满月见");
      formEl.reset();
    });
  });

  /* ---------- Toast ---------- */
  var toastEl = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 3600);
  }
  window.showToast = showToast;

  /* ---------- Reading progress ---------- */
  var progress = document.getElementById("readingProgress");
  var articleBody = document.getElementById("articleBody");
  if (progress && articleBody) {
    function updateProgress() {
      var rect = articleBody.getBoundingClientRect();
      var total = rect.height - window.innerHeight * 0.4;
      var passed = -rect.top + window.innerHeight * 0.4;
      var p = Math.max(0, Math.min(1, passed / Math.max(total, 1)));
      progress.style.width = (p * 100) + "%";
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* =========================================================
     Motion layer (2026-12)
     ========================================================= */
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- Scroll progress line ---------- */
  var scrollLine = document.createElement("div");
  scrollLine.className = "scroll-line";
  document.body.appendChild(scrollLine);

  /* ---------- Cursor glow ---------- */
  var glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);
  if (finePointer) {
    var gx = 0, gy = 0, gtx = 0, gty = 0, glowOn = false;
    document.addEventListener("pointermove", function (e) {
      gtx = e.clientX; gty = e.clientY;
      if (!glowOn) { glowOn = true; document.body.classList.add("has-glow"); }
    }, { passive: true });
    (function glowLoop() {
      gx += (gtx - gx) * 0.12;
      gy += (gty - gy) * 0.12;
      glow.style.transform = "translate3d(" + (gx - 280) + "px," + (gy - 280) + "px,0)";
      requestAnimationFrame(glowLoop);
    })();
  }

  /* ---------- Parallax + scroll line (rAF throttled) ---------- */
  var parallaxEls = reduceMotion ? [] : Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var ticking = false;
  function onFrame() {
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    scrollLine.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i];
      var r = el.getBoundingClientRect();
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.1;
      var off = (r.top + r.height / 2 - window.innerHeight / 2) * speed;
      el.style.translate = "0 " + off.toFixed(1) + "px";
    }
    ticking = false;
  }
  function requestFrame() {
    if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
  }
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame);
  onFrame();

  /* ---------- 3D tilt cards ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll("[data-tilt]").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--rx", ((0.5 - py) * 7).toFixed(2) + "deg");
        el.style.setProperty("--ry", ((px - 0.5) * 7).toFixed(2) + "deg");
        el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll(".magnetic").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.24;
        el.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
      });
      el.addEventListener("pointerleave", function () { el.style.transform = ""; });
    });
  }

  /* ---------- Page transition ---------- */
  if (!reduceMotion) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || a.target === "_blank") return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!/\.html(\?|$)/.test(href) && href.indexOf("http") !== 0) return;
      if (href.indexOf("http") === 0 && href.indexOf(location.origin) !== 0) return;
      e.preventDefault();
      document.body.classList.add("is-leaving");
      setTimeout(function () { location.href = href; }, 170);
    });
  }

  /* ---------- Size strip reveal (planets) ---------- */
  var sizeStrip = document.querySelector(".size-strip");
  if (sizeStrip) {
    if ("IntersectionObserver" in window && !reduceMotion) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); sio.unobserve(en.target); }
        });
      }, { threshold: 0.25 });
      sio.observe(sizeStrip);
    } else {
      sizeStrip.classList.add("is-visible");
    }
  }

  /* ---------- Cosmic scale slider (about) ---------- */
  var scaleRange = document.getElementById("scaleRange");
  if (scaleRange) {
    var scaleData = [
      ["人", "10⁰ 米：一个普通人的身高尺度。所有天文故事的起点，都站在这里。"],
      ["一栋楼", "10¹ 米：四层楼的高度。人类最早的观星台，大约就是这样的尺寸。"],
      ["一条街", "10² 米：从街头走到街尾，光只需要走百万分之一秒。"],
      ["一座城", "10³ 米：城市尺度。夜里抬头，光污染会吃掉大半星空。"],
      ["一座岛", "10⁴ 米：10 公里。地平线的另一端，就消失在这个距离上。"],
      ["对流层顶", "10⁵ 米：100 公里。越过这条线，天空变成黑色，星星不再闪烁。"],
      ["地球半径", "6.4 × 10⁶ 米：从地表到地心，人类钻得最深的井只有 12 公里。"],
      ["地球直径", "1.27 × 10⁷ 米：一颗蓝色弹珠。绕赤道一圈约 4 万公里。"],
      ["地月距离", "3.8 × 10⁸ 米：光走 1.3 秒。阿波罗飞船飞了三天。"],
      ["太阳直径", "1.4 × 10⁹ 米：能装下 130 万个地球的恒星。"],
      ["日地距离", "1.5 × 10¹¹ 米：1 个天文单位，光走 8 分 20 秒。"],
      ["太阳系（至海王星）", "4.5 × 10¹² 米：阳光到这里要 4 小时。旅行者号飞了 12 年。"],
      ["旅行者 1 号", "2.5 × 10¹³ 米：目前人类最远的机器，仍在向外。"],
      ["光走一天", "2.6 × 10¹³ 米：一光日。太阳系的边界比想象中远得多。"],
      ["奥尔特云内缘", "10¹⁴ 米：彗星的故乡，太阳引力的最后一道门槛。"],
      ["一光年", "9.5 × 10¹⁵ 米：光走一年。用最快的飞船，也要一万八千年。"],
      ["比邻星", "4 × 10¹⁶ 米：4.24 光年外，离我们最近的恒星。"],
      ["恒星之间的空隙", "10¹⁷ 米：星际介质稀薄到每立方厘米只有几个原子。"],
      ["邻近星团", "10¹⁸ 米：几十颗恒星松散地聚在一起，像散落的火种。"],
      ["分子云", "10¹⁹ 米：恒星的产房，冷、暗、缓慢地坍缩。"],
      ["星云与旋臂", "10²⁰ 米：银河系的旋臂从我们身边扫过，我们看不见它的全貌。"],
      ["银河系", "10²¹ 米：约 10 万光年宽，2,000 亿颗恒星，我们住在猎户臂上。"],
      ["本星系群", "10²² 米：银河系、仙女座与几十个小星系，被引力绑在一起。"],
      ["室女座超星系团", "10²³ 米：上千个星系组成的结构，银河系只是其中之一。"],
      ["拉尼亚凯亚", "5 × 10²⁴ 米：我们所在的超星系团，直径约 5.2 亿光年。"],
      ["宇宙网", "10²⁵ 米：星系沿纤维状结构排列，空隙大得惊人。"],
      ["可观测宇宙半径", "4.4 × 10²⁶ 米：138 亿年的光，走了 465 亿光年才到这里。"],
      ["可观测宇宙直径", "8.8 × 10²⁶ 米：930 亿光年。之外还有什么，我们暂时无法回答。"]
    ];
    var scalePow = document.getElementById("scalePow");
    var scaleName = document.getElementById("scaleName");
    var scaleDesc = document.getElementById("scaleDesc");
    function renderScale() {
      var n = parseInt(scaleRange.value, 10);
      var d = scaleData[n] || scaleData[0];
      if (scalePow) scalePow.innerHTML = "10<sup>" + n + "</sup> m";
      var body = d[1];
      var sep = body.indexOf('：');
      if (sep > 0 && sep <= 16) body = body.slice(sep + 1);
      if (scaleName) scaleName.textContent = d[0];
      if (scaleDesc) scaleDesc.textContent = body;
    }
    scaleRange.addEventListener("input", renderScale);
    renderScale();
  }
})();
