/* ============================================================
   Augusta National Heatmap – App Logic & SVG Renderer
   ============================================================ */

(function () {
  "use strict";

  /* ── State ── */
  let currentHole = 0;       // index into HOLE_DATA (0–17)
  let currentMode = "drive"; // 'drive' | 'approach'

  /* ── DOM refs ── */
  const holeSvg         = document.getElementById("holeSvg");
  const diagramTitle    = document.getElementById("diagramTitle");
  const infoHoleNumber  = document.getElementById("infoHoleNumber");
  const infoHoleName    = document.getElementById("infoHoleName");
  const infoPar         = document.getElementById("infoPar");
  const infoYards       = document.getElementById("infoYards");
  const infoDescription = document.getElementById("infoDescription");
  const strategyLabel   = document.getElementById("strategyLabel");
  const strategyNote    = document.getElementById("strategyNote");
  const zoneList        = document.getElementById("zoneList");
  const drivesBtn       = document.getElementById("drivesBtn");
  const approachBtn     = document.getElementById("approachBtn");
  const prevBtn         = document.getElementById("prevHole");
  const nextBtn         = document.getElementById("nextHole");
  const holeTabs        = document.getElementById("holeTabs");

  /* ══════════════════════════════════════════
     Build hole-tab buttons (1–18)
  ══════════════════════════════════════════ */
  function buildTabs() {
    HOLE_DATA.forEach(function (hole, idx) {
      const btn = document.createElement("button");
      btn.className = "hole-tab";
      btn.textContent = hole.id;
      btn.setAttribute("aria-label", "Hole " + hole.id + " – " + hole.name);
      btn.addEventListener("click", function () {
        currentHole = idx;
        render();
      });
      holeTabs.appendChild(btn);
    });
  }

  /* ══════════════════════════════════════════
     SVG helpers
  ══════════════════════════════════════════ */
  function svgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    return el;
  }

  function makePolygon(points, cssClass, opacity) {
    return svgEl("polygon", {
      points: points,
      class: cssClass,
      opacity: opacity != null ? opacity : 1
    });
  }

  function makeRect(x, y, w, h, cssClass) {
    return svgEl("rect", { x: x, y: y, width: w, height: h, class: cssClass });
  }

  function makeEllipse(cx, cy, rx, ry, cssClass) {
    return svgEl("ellipse", { cx: cx, cy: cy, rx: rx, ry: ry, class: cssClass });
  }

  function makeCircle(cx, cy, r, fill) {
    return svgEl("circle", { cx: cx, cy: cy, r: r, fill: fill });
  }

  function makePath(d, cssClass) {
    return svgEl("path", { d: d, class: cssClass });
  }

  function makeText(x, y, text, attrs) {
    const el = svgEl("text", Object.assign({ x: x, y: y }, attrs));
    el.textContent = text;
    return el;
  }

  /* ══════════════════════════════════════════
     Draw a single hole into the SVG
  ══════════════════════════════════════════ */
  function drawHole(hole, mode) {
    // Clear SVG
    while (holeSvg.firstChild) holeSvg.removeChild(holeSvg.firstChild);

    const g = svgEl("g", {});

    /* 1 ── Background (rough) */
    g.appendChild(makeRect(0, 0, 300, 600, "hole-rough"));

    /* 2 ── Fairway corridor */
    if (hole.layout.fairway) {
      g.appendChild(makePolygon(hole.layout.fairway, "hole-fairway"));
    }

    /* 3 ── Water hazards */
    if (hole.layout.water) {
      const paths = hole.layout.water.split(" M ").filter(Boolean);
      paths.forEach(function (p, i) {
        const d = (i === 0 ? "" : "M ") + p;
        g.appendChild(makePath(d.trim(), "hole-water"));
      });
    }

    /* 4 ── Fringe around green */
    g.appendChild(makeEllipse(
      hole.layout.greenCx,
      hole.layout.greenCy,
      hole.layout.fringeRx,
      hole.layout.fringeRy,
      "hole-fringe"
    ));

    /* 5 ── Putting green */
    g.appendChild(makeEllipse(
      hole.layout.greenCx,
      hole.layout.greenCy,
      hole.layout.greenRx,
      hole.layout.greenRy,
      "hole-green"
    ));

    /* 6 ── Bunkers */
    (hole.layout.bunkers || []).forEach(function (b) {
      g.appendChild(makeEllipse(b.cx, b.cy, b.rx, b.ry, "hole-bunker"));
    });

    /* 7 ── Tee box */
    const t = hole.layout;
    if (t.teeX != null) {
      g.appendChild(makeRect(t.teeX, t.teeY, t.teeW, t.teeH, "hole-tee"));
    }

    /* 8 ── Pin / flag marker */
    const gcx = hole.layout.greenCx;
    const gcy = hole.layout.greenCy;
    g.appendChild(makeCircle(gcx, gcy, 3, "#fff"));
    // Flag stick
    const stick = svgEl("line", {
      x1: gcx, y1: gcy - 3,
      x2: gcx, y2: gcy - 18,
      stroke: "#fff",
      "stroke-width": "1.2"
    });
    g.appendChild(stick);
    // Flag
    const flag = svgEl("polygon", {
      points: gcx + "," + (gcy - 18) + " " +
              (gcx + 10) + "," + (gcy - 15) + " " +
              gcx + "," + (gcy - 12),
      fill: "#e53e3e"
    });
    g.appendChild(flag);

    /* 9 ── Heatmap zones */
    const zones = (mode === "drive" && !hole.par3)
      ? hole.driveZones
      : hole.approachZones;

    if (zones) {
      zones.forEach(function (zone) {
        const poly = makePolygon(zone.points, "heatzone " + zone.color);
        g.appendChild(poly);
      });
    }

    /* 10 ── Hole number label at top-right */
    g.appendChild(makeText(282, 18, "#" + hole.id, {
      "text-anchor": "end",
      fill: "rgba(255,255,255,.55)",
      "font-size": "11",
      "font-family": "Georgia, serif",
      "font-style": "italic"
    }));

    /* 11 ── "TEE" label */
    if (t.teeX != null) {
      g.appendChild(makeText(
        t.teeX + t.teeW / 2,
        t.teeY + 9,
        "TEE",
        {
          "text-anchor": "middle",
          fill: "rgba(0,0,0,.65)",
          "font-size": "5",
          "font-family": "Georgia, serif"
        }
      ));
    }

    /* 12 ── Par-3 notice when drive tab selected on par 3 */
    if (mode === "drive" && hole.par3) {
      const notice = svgEl("g", {});
      notice.appendChild(makeRect(50, 230, 200, 40, ""));
      const noticeRect = makeRect(50, 230, 200, 40, "");
      noticeRect.setAttribute("fill", "rgba(0,0,0,.5)");
      noticeRect.setAttribute("rx", "6");
      notice.appendChild(noticeRect);
      const noticeText = makeText(150, 246, "Par 3 — Approach Zones Shown", {
        "text-anchor": "middle",
        fill: "#f5d061",
        "font-size": "8",
        "font-family": "Georgia, serif"
      });
      const noticeText2 = makeText(150, 260, "(Tee shot IS the approach)", {
        "text-anchor": "middle",
        fill: "#d8d0bc",
        "font-size": "7",
        "font-family": "Georgia, serif",
        "font-style": "italic"
      });
      notice.appendChild(noticeText);
      notice.appendChild(noticeText2);
      g.appendChild(notice);
    }

    holeSvg.appendChild(g);
  }

  /* ══════════════════════════════════════════
     Update info panel
  ══════════════════════════════════════════ */
  function updateInfoPanel(hole, mode) {
    diagramTitle.innerHTML = "Hole " + hole.id + " &mdash; " + hole.name;
    infoHoleNumber.textContent = hole.id;
    infoHoleName.textContent   = hole.name;
    infoPar.textContent        = "Par " + hole.par;
    infoYards.textContent      = hole.yards + " yds";
    infoDescription.textContent = hole.description;

    const isApproach = mode === "approach" || hole.par3;
    strategyLabel.textContent = isApproach ? "Approach Strategy" : "Drive Strategy";
    strategyNote.textContent  = isApproach ? hole.approachNote : hole.driveNote;

    // Zone list
    const zones = (mode === "drive" && !hole.par3)
      ? hole.driveZones
      : hole.approachZones;

    zoneList.innerHTML = "";
    if (zones) {
      zones.forEach(function (zone) {
        const li = document.createElement("li");
        const dot = document.createElement("span");
        dot.className = "zone-dot " + zone.color;
        li.appendChild(dot);
        li.appendChild(document.createTextNode(zone.label));
        zoneList.appendChild(li);
      });
    }
  }

  /* ══════════════════════════════════════════
     Update tab styles
  ══════════════════════════════════════════ */
  function updateTabs() {
    const tabs = holeTabs.querySelectorAll(".hole-tab");
    tabs.forEach(function (tab, idx) {
      tab.classList.toggle("active", idx === currentHole);
    });
    drivesBtn.classList.toggle("active", currentMode === "drive");
    approachBtn.classList.toggle("active", currentMode === "approach");
  }

  /* ══════════════════════════════════════════
     Master render function
  ══════════════════════════════════════════ */
  function render() {
    const hole = HOLE_DATA[currentHole];
    drawHole(hole, currentMode);
    updateInfoPanel(hole, currentMode);
    updateTabs();
    // Scroll tab into view
    const tab = holeTabs.querySelectorAll(".hole-tab")[currentHole];
    if (tab) tab.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }

  /* ══════════════════════════════════════════
     Event listeners
  ══════════════════════════════════════════ */
  prevBtn.addEventListener("click", function () {
    currentHole = (currentHole - 1 + HOLE_DATA.length) % HOLE_DATA.length;
    render();
  });

  nextBtn.addEventListener("click", function () {
    currentHole = (currentHole + 1) % HOLE_DATA.length;
    render();
  });

  drivesBtn.addEventListener("click", function () {
    currentMode = "drive";
    render();
  });

  approachBtn.addEventListener("click", function () {
    currentMode = "approach";
    render();
  });

  /* Keyboard navigation */
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      currentHole = (currentHole + 1) % HOLE_DATA.length;
      render();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      currentHole = (currentHole - 1 + HOLE_DATA.length) % HOLE_DATA.length;
      render();
    } else if (e.key === "d" || e.key === "D") {
      currentMode = "drive";
      render();
    } else if (e.key === "a" || e.key === "A") {
      currentMode = "approach";
      render();
    }
  });

  /* ══════════════════════════════════════════
     Bootstrap
  ══════════════════════════════════════════ */
  buildTabs();
  render();
})();
