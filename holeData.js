/* ============================================================
   Augusta National – All 18 Hole Data
   SVG coordinate space: 300 × 600  (tee near bottom, green near top)
   ============================================================ */

/* eslint-disable */
const HOLE_DATA = [

  /* ──────────────────────────────────────────────────────────
     HOLE 1  Tea Olive  •  Par 4  •  445 yards
     Slight right-to-left with elevated green
  ────────────────────────────────────────────────────────── */
  {
    id: 1, name: "Tea Olive", par: 4, yards: 445, par3: false,
    description:
      "A deceptively challenging opener. The slightly elevated green tilts from back-left to front-right. " +
      "The approach angle from the left side of the fairway is far superior, " +
      "and staying below the hole is essential for a birdie look.",
    layout: {
      fairway: "128,575 178,575 184,390 192,210 190,52 145,52 136,210 120,390",
      greenCx: 168, greenCy: 68, greenRx: 27, greenRy: 20,
      fringeRx: 33, fringeRy: 26,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 132, cy: 64, rx: 15, ry: 9 },  // left of green
        { cx: 205, cy: 64, rx: 12, ry: 8 },  // right of green
        { cx: 120, cy: 308, rx: 10, ry: 7 }, // left fairway bunker
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Center-Left Fairway – best angle to elevated green; birdie range",          points: "128,358 172,358 175,448 125,448" },
      { color: "par",    label: "Right Fairway Edge – playable, slightly worse approach angle",              points: "172,358 202,358 206,448 175,448" },
      { color: "par",    label: "Left Fairway Edge – tree interference possible on approach",                points: "98,358 128,358 125,448 93,448" },
      { color: "bogey",  label: "Right Rough / Trees – severely blocked approach line",                      points: "202,338 258,338 262,460 206,460" },
      { color: "bogey",  label: "Left Rough / Trees – deep rough; difficult recovery",                       points: "38,338 98,338 93,460 32,460" },
    ],
    approachZones: [
      { color: "birdie", label: "On Green – right-center, below the hole; makeable birdie putt",            points: "148,62 190,62 190,84 148,84" },
      { color: "par",    label: "Left Half of Green – longer putt but makeable two-putt",                   points: "118,54 148,54 148,84 118,84" },
      { color: "par",    label: "Front Fringe – easy chip; two-putt par likely",                            points: "130,84 196,84 196,99 130,99" },
      { color: "bogey",  label: "Left Greenside Bunker – awkward stance; difficult up-and-down",            points: "98,44 132,44 132,68 98,68" },
      { color: "bogey",  label: "Right of Green / Long – recovery from difficult angle",                    points: "190,44 228,44 228,80 190,80" },
      { color: "bogey",  label: "Long Over Green – steep downhill chip; bogey likely",                      points: "130,20 196,20 196,52 130,52" },
    ],
    driveNote:
      "Left-center of the fairway provides the best approach angle to this elevated green. " +
      "Optimal distance is 270–290 yards. The right side trees significantly obstruct the approach line. " +
      "The left fairway bunker at ~230 yards catches many over-draws.",
    approachNote:
      "Stay below the hole at all costs — putts from above hole are very fast and often run well past. " +
      "The left greenside bunker is one of the trickiest on the course. " +
      "Club selection: the green is slightly higher than it appears from the fairway."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 2  Pink Dogwood  •  Par 5  •  575 yards
     S-curve; cross-bunkers in fairway ~240 yards; large left-green bunker
  ────────────────────────────────────────────────────────── */
  {
    id: 2, name: "Pink Dogwood", par: 5, yards: 575, par3: false,
    description:
      "A gentle S-shaped par 5 that invites aggression but punishes greed. " +
      "Cross-bunkers lurk at the driving zone, and the large bunker left of the green " +
      "is one of the most strategic hazards on the back nine.",
    layout: {
      fairway: "125,575 178,575 182,392 194,260 194,52 148,52 138,256 120,392",
      greenCx: 170, greenCy: 66, greenRx: 26, greenRy: 18,
      fringeRx: 32, fringeRy: 24,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 112, cy: 382, rx: 15, ry: 10 }, // left cross bunker
        { cx: 196, cy: 385, rx: 13, ry: 10 }, // right cross bunker
        { cx: 142, cy: 60,  rx: 20, ry: 13 }, // large left-green bunker
        { cx: 205, cy: 98,  rx: 13, ry: 9  }, // right approach bunker
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Right-Center Fairway (past cross-bunkers) – short approach in play",       points: "152,355 194,355 198,440 152,440" },
      { color: "par",    label: "Center Fairway (short of cross-bunkers) – longer 3rd shot",                points: "126,398 152,398 152,452 126,452" },
      { color: "par",    label: "Left Fairway – safe but longer; green in 3 only",                         points: "98,360 126,360 124,445 94,445" },
      { color: "bogey",  label: "Cross Bunkers – blocked layup; difficult recovery",                        points: "100,368 122,368 122,390 100,390" },
      { color: "bogey",  label: "Right Cross Bunker Zone – approach greatly complicated",                   points: "194,368 218,368 218,392 194,392" },
      { color: "bogey",  label: "Left Rough / Trees – difficult recovery angle",                            points: "38,355 98,355 94,450 34,450" },
    ],
    approachZones: [
      { color: "birdie", label: "Center-Right of Green – below the hole; prime birdie territory",           points: "148,58 194,58 194,80 148,80" },
      { color: "par",    label: "Right of Green – makeable two-putt",                                       points: "194,52 218,52 218,82 194,82" },
      { color: "par",    label: "Front Fringe – chip/putt for par",                                        points: "134,80 196,80 196,96 134,96" },
      { color: "bogey",  label: "Large Left Bunker – very long blast; bogey or worse",                     points: "118,46 142,46 142,70 118,70" },
      { color: "bogey",  label: "Long Over Green – recovery chip from rough; bogey common",                 points: "134,20 196,20 196,52 134,52" },
      { color: "bogey",  label: "Short of Green in Rough – uphill chip; tricky",                           points: "128,96 196,96 196,115 128,115" },
    ],
    driveNote:
      "The ideal drive is right-center past the cross-bunkers (~250 yards), leaving a clear second shot. " +
      "Long hitters can reach the green in two if they find the fairway. " +
      "The S-curve means wind affects club selection on both sides of the hole.",
    approachNote:
      "The large bunker left of the green is the defining feature of this green complex. " +
      "Approach from the right side of the fairway to avoid it. " +
      "On par-5 third shots, being below the hole is essential — the back portion of the green is very fast."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 3  Flowering Peach  •  Par 4  •  350 yards
     Short par 4; slight left; elevated, crowned green
  ────────────────────────────────────────────────────────── */
  {
    id: 3, name: "Flowering Peach", par: 4, yards: 350, par3: false,
    description:
      "The shortest par 4 on the course, but a tricky one. The elevated, crowned green " +
      "slopes in multiple directions and repels approach shots. " +
      "Tempting to be aggressive off the tee, but placement matters more than distance here.",
    layout: {
      fairway: "126,575 176,575 172,392 164,215 165,52 118,52 114,210 118,392",
      greenCx: 140, greenCy: 66, greenRx: 24, greenRy: 17,
      fringeRx: 30, fringeRy: 23,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 112, cy: 96, rx: 12, ry: 8 },  // front left bunker
        { cx: 170, cy: 68, rx: 12, ry: 9 },  // right of green
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Right-Center Fairway – opens best approach angle to elevated green",       points: "145,362 178,362 180,432 143,432" },
      { color: "par",    label: "Left-Center Fairway – acceptable position; slightly harder angle",         points: "115,362 145,362 143,432 113,432" },
      { color: "par",    label: "Short of Ideal Distance – left in farther than optimal",                   points: "145,435 178,435 178,490 145,490" },
      { color: "bogey",  label: "Left Rough / Trees – tight recovery; pine straw likely",                   points: "62,352 115,352 113,445 58,445" },
      { color: "bogey",  label: "Right Rough – short-sides the approach; penalty likely",                   points: "178,352 235,352 238,445 180,445" },
    ],
    approachZones: [
      { color: "birdie", label: "Center of Green, Below Hole – best putt position",                         points: "122,68 165,68 165,82 122,82" },
      { color: "par",    label: "Left Half of Green – two-putt manageable",                                 points: "118,52 140,52 140,82 118,82" },
      { color: "par",    label: "Short/Front – good chip from here; par expected",                         points: "118,82 165,82 165,100 118,100" },
      { color: "bogey",  label: "Front Left Bunker – awkward bunker shot to small green",                   points: "98,86 118,86 118,108 98,108" },
      { color: "bogey",  label: "Right Bunker – chip from difficult angle; bogey common",                   points: "168,56 192,56 192,80 168,80" },
      { color: "bogey",  label: "Long / Over Crown – fast runout; par very unlikely",                       points: "114,22 168,22 168,52 114,52" },
    ],
    driveNote:
      "The right-center of the fairway leaves a short iron to the elevated green. " +
      "Big hitters can reach this green in one but risk running through. " +
      "At ~350 yards, a 3-wood to the right side is often the smart play.",
    approachNote:
      "The crowned green repels shots that miss even slightly. " +
      "Never go long — the chip from behind the green plays over a severe slope. " +
      "Being below the hole (front-left area) is the safest position."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 4  Flowering Crabapple  •  Par 3  •  240 yards
     Long uphill par 3; bunkers both sides; tiered green
  ────────────────────────────────────────────────────────── */
  {
    id: 4, name: "Flowering Crabapple", par: 3, yards: 240, par3: true,
    description:
      "One of the longest and most demanding par 3s in major championship golf. " +
      "Playing uphill into the prevailing wind, even long hitters may reach for a fairway wood. " +
      "Large bunkers guard both sides, and the tiered green can make two putts from the back tier feel impossible.",
    layout: {
      fairway: "135,488 165,488 168,52 132,52",
      greenCx: 152, greenCy: 70, greenRx: 34, greenRy: 22,
      fringeRx: 40, fringeRy: 28,
      teeX: 130, teeY: 480, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 105, cy: 68, rx: 22, ry: 13 }, // left bunker
        { cx: 202, cy: 64, rx: 20, ry: 13 }, // right bunker
      ],
      water: null
    },
    driveZones: null, // par 3
    approachZones: [
      { color: "birdie", label: "Lower Tier, Center – best putt at the hole; birdie realistic",             points: "128,68 178,68 178,88 128,88" },
      { color: "par",    label: "Back / Upper Tier – two-putt achievable; stay calm",                       points: "125,48 180,48 180,68 125,68" },
      { color: "bogey",  label: "Left Bunker – long blast; difficult to control distance from sand",        points: "82,52 108,52 108,88 82,88" },
      { color: "bogey",  label: "Right Bunker – steep shot; saves par by exception",                        points: "196,48 226,48 226,86 196,86" },
      { color: "bogey",  label: "Short of Green – wrong club selection; uphill chip",                       points: "128,88 178,88 178,112 128,112" },
      { color: "bogey",  label: "Long Over Green – downhill chip; very dangerous",                          points: "125,26 180,26 180,48 125,48" },
    ],
    driveNote: "",
    approachNote:
      "Club selection is everything at the 4th — the uphill illusion makes the green look closer than it is. " +
      "Aim for the center or lower tier to give yourself a realistic par or birdie putt. " +
      "Both bunkers are deep and the shots from them are among the toughest recoveries on the course."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 5  Magnolia  •  Par 4  •  455 yards
     Straight; tight corridor; trees both sides; two-tiered green
  ────────────────────────────────────────────────────────── */
  {
    id: 5, name: "Magnolia", par: 4, yards: 455, par3: false,
    description:
      "A straightforward-looking par 4 that plays deceptively difficult. " +
      "Magnolia trees crowd both sides of a narrow fairway, and the two-tiered green " +
      "makes club selection to the correct tier critical. " +
      "Missing long leaves a treacherous downhill chip.",
    layout: {
      fairway: "122,575 178,575 180,385 180,195 178,52 135,52 118,195 118,385",
      greenCx: 155, greenCy: 66, greenRx: 27, greenRy: 19,
      fringeRx: 33, fringeRy: 25,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 128, cy: 66, rx: 12, ry: 9 },  // left of green
        { cx: 190, cy: 62, rx: 11, ry: 8 },  // right of green
        { cx: 118, cy: 348, rx: 11, ry: 7 }, // left fairway bunker
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Center Fairway – optimal drive; straightforward iron approach",            points: "126,358 172,358 172,448 124,448" },
      { color: "par",    label: "Right Fairway Edge – playable; slightly blocked by trees",                 points: "172,358 202,358 204,448 172,448" },
      { color: "par",    label: "Left Fairway Edge – possible bunker; approach affected",                   points: "97,358 126,358 124,448 93,448" },
      { color: "bogey",  label: "Right Rough / Magnolias – heavily penalized; recovery difficult",          points: "202,338 258,338 262,458 205,458" },
      { color: "bogey",  label: "Left Rough / Magnolias – trees block direct approach",                     points: "38,338 97,338 93,458 34,458" },
    ],
    approachZones: [
      { color: "birdie", label: "Center-Left Green, Below Hole – two-putt or better expected",             points: "122,64 158,64 158,82 122,82" },
      { color: "par",    label: "Center-Right Green – putt manageable from this side",                     points: "158,58 182,58 182,82 158,82" },
      { color: "par",    label: "Front Fringe – chip to correct tier for par",                             points: "126,82 182,82 182,98 126,98" },
      { color: "bogey",  label: "Left Bunker – tough shot; small landing area in bunker",                  points: "105,54 128,54 128,78 105,78" },
      { color: "bogey",  label: "Right Bunker / Long – recovery complicated by tier",                      points: "182,46 210,46 210,80 182,80" },
      { color: "bogey",  label: "Long Over Green – steep downhill chip; bogey almost certain",             points: "122,22 182,22 182,52 122,52" },
    ],
    driveNote:
      "The center of the fairway keeps all approach options open. " +
      "The magnolia trees are the defining hazard off the tee — a 30-yard miss can mean a lost ball. " +
      "Optimal landing zone is 265–290 yards to leave a mid-iron into the green.",
    approachNote:
      "The two-tiered green demands precise yardage to the correct level. " +
      "Being on the wrong tier typically means a very difficult lag putt. " +
      "The green runs noticeably faster than it appears and repels anything long."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 6  Juniper  •  Par 3  •  180 yards
     Downhill par 3; prominent front bunkers; back left pin = trouble
  ────────────────────────────────────────────────────────── */
  {
    id: 6, name: "Juniper", par: 3, yards: 180, par3: true,
    description:
      "A visually striking downhill par 3 where the front bunkers are the defining visual feature. " +
      "The green is wider than it is deep, and the back left portion is the most treacherous pin position. " +
      "Club selection must account for the significant downhill elevation change.",
    layout: {
      fairway: "132,448 182,448 188,52 128,52",
      greenCx: 165, greenCy: 68, greenRx: 34, greenRy: 20,
      fringeRx: 40, fringeRy: 26,
      teeX: 130, teeY: 440, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 128, cy: 100, rx: 18, ry: 12 }, // front left bunker
        { cx: 198, cy: 96,  rx: 15, ry: 11 }, // front right bunker
        { cx: 168, cy: 38,  rx: 20, ry: 12 }, // rear bunker
      ],
      water: null
    },
    driveZones: null, // par 3
    approachZones: [
      { color: "birdie", label: "Right-Center Green – ball feeds toward most pin positions; birdie chance",  points: "152,58 198,58 198,84 152,84" },
      { color: "par",    label: "Left Half of Green – two-putt par manageable",                            points: "128,52 152,52 152,84 128,84" },
      { color: "par",    label: "Just Right / Short-Side Fringe – chip for par",                          points: "198,54 228,54 228,82 198,82" },
      { color: "bogey",  label: "Front Left Bunker – uphill sand shot; tough up-and-down",                 points: "108,86 148,86 148,110 108,110" },
      { color: "bogey",  label: "Front Right Bunker – awkward stance possible; par is hard",              points: "182,85 220,85 220,108 182,108" },
      { color: "bogey",  label: "Long / Rear – downhill chip on a fast surface; bogey or worse",          points: "128,26 205,26 205,52 128,52" },
    ],
    driveNote: "",
    approachNote:
      "The downhill nature adds roughly one club of extra carry. " +
      "The right-center is the preferred position — the green's slope feeds the ball toward the center. " +
      "Avoid the front bunkers at all costs; the shot from there plays up a steep bank to a fast green."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 7  Pampas  •  Par 4  •  450 yards
     Strong dogleg left; narrow fairway; small green; 4 bunkers
  ────────────────────────────────────────────────────────── */
  {
    id: 7, name: "Pampas", par: 4, yards: 450, par3: false,
    description:
      "A strong dogleg-left par 4 with one of the narrowest fairways on the course. " +
      "The small green is surrounded by four bunkers, making the approach one of the most demanding. " +
      "Precision off the tee is essential — the left side of the fairway opens up the best angle.",
    layout: {
      fairway: "122,575 120,315 86,205 60,58 108,58 112,205 168,315 168,575",
      greenCx: 84, greenCy: 70, greenRx: 25, greenRy: 17,
      fringeRx: 31, fringeRy: 23,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 58,  cy: 92, rx: 12, ry: 8 },  // front left bunker
        { cx: 112, cy: 72, rx: 12, ry: 8 },  // right of green
        { cx: 60,  cy: 52, rx: 10, ry: 7 },  // rear left bunker
        { cx: 100, cy: 92, rx: 10, ry: 7 },  // front right bunker
        { cx: 118, cy: 295, rx: 11, ry: 7 }, // left fairway bunker
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Left-Center Fairway – best angle for dogleg; sets up short iron",         points: "120,338 155,338 155,440 118,440" },
      { color: "par",    label: "Center-Right Fairway – longer approach; blocked angle",                   points: "155,338 185,338 185,440 155,440" },
      { color: "par",    label: "Left Edge – nearly in trees but angle is good",                           points: "90,338 120,338 118,440 88,440" },
      { color: "bogey",  label: "Right Rough / Trees – approach requires a punch; bogey expected",         points: "185,322 242,322 245,455 188,455" },
      { color: "bogey",  label: "Left Rough – buried lie in rough; severe angle",                          points: "42,322 90,322 88,455 38,455" },
    ],
    approachZones: [
      { color: "birdie", label: "On Green, Below Hole – small target; birdie putt from here",              points: "65,66 108,66 108,82 65,82" },
      { color: "par",    label: "Left Side of Green – challenging putt; par is the goal",                  points: "42,56 65,56 65,82 42,82" },
      { color: "par",    label: "Front Fringe – chip over bunker; par possible",                           points: "55,82 110,82 110,98 55,98" },
      { color: "bogey",  label: "Any Bunker – four bunkers surround; up-and-down saves are rare",          points: "100,54 128,54 128,80 100,80" },
      { color: "bogey",  label: "Front Left Bunker – deep; difficult explosion shot",                      points: "40,84 62,84 62,108 40,108" },
      { color: "bogey",  label: "Long / Over Green – chip from heavy rough over bunkers",                  points: "50,26 112,26 112,58 50,58" },
    ],
    driveNote:
      "The left-center of the fairway is the premium position on this dogleg. " +
      "A perfectly placed drive opens up a short iron to the small, well-guarded green. " +
      "Missing right adds 20-30 yards to the approach and changes the angle drastically.",
    approachNote:
      "With four bunkers surrounding this small green, precision is everything. " +
      "Coming in from the left side of the fairway allows for the most direct line to the flag. " +
      "A miss in any direction will likely mean bogey — the up-and-down save percentage here is very low."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 8  Yellow Jasmine  •  Par 5  •  570 yards
     Long uphill par 5; right-side fairway bunker; green visible from far
  ────────────────────────────────────────────────────────── */
  {
    id: 8, name: "Yellow Jasmine", par: 5, yards: 570, par3: false,
    description:
      "The longest hole on the course and a true three-shot par 5 for most players. " +
      "Playing uphill throughout, the distances feel even longer. " +
      "A large right-side fairway bunker penalizes right misses, and the green is " +
      "protected by bunkers on both sides.",
    layout: {
      fairway: "122,575 178,575 180,385 175,225 162,122 162,52 135,52 122,118 122,220 118,385",
      greenCx: 148, greenCy: 66, greenRx: 25, greenRy: 18,
      fringeRx: 31, fringeRy: 24,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 192, cy: 328, rx: 14, ry: 10 }, // right fairway bunker
        { cx: 124, cy: 68,  rx: 12, ry: 8  }, // left of green
        { cx: 178, cy: 64,  rx: 10, ry: 8  }, // right of green
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Center-Left Fairway – avoids right bunker; best angle for long hitter",   points: "122,352 182,352 182,445 120,445" },
      { color: "par",    label: "Right Fairway Edge – near bunker; approach angle slightly worse",          points: "182,352 212,352 215,445 182,445" },
      { color: "par",    label: "Short but in Fairway – lay up; full 3-shot strategy works",                points: "122,448 182,448 182,498 122,498" },
      { color: "bogey",  label: "Right Fairway Bunker – 200+ yards out; tough to advance",                 points: "180,312 222,312 225,368 182,368" },
      { color: "bogey",  label: "Left Rough / Trees – pine straw likely; next shot is a recovery",         points: "45,342 122,342 120,455 40,455" },
    ],
    approachZones: [
      { color: "birdie", label: "Center of Green – below the hole; birdie putt in range",                  points: "126,58 168,58 168,80 126,80" },
      { color: "par",    label: "Right of Green – slightly above hole but manageable",                     points: "168,54 192,54 192,80 168,80" },
      { color: "par",    label: "Front Fringe – chip/putt for par; good distance control needed",          points: "126,80 176,80 176,96 126,96" },
      { color: "bogey",  label: "Left Bunker – uphill blast; distance control tricky",                    points: "105,54 126,54 126,78 105,78" },
      { color: "bogey",  label: "Right Bunker – difficult angle; bogey likely",                            points: "192,48 218,48 218,80 192,80" },
      { color: "bogey",  label: "Long Over Green – downhill chip on fast green; double bogey lurks",       points: "122,22 180,22 180,52 122,52" },
    ],
    driveNote:
      "Avoid the right fairway bunker at all costs — it takes the green out of play for the second shot. " +
      "Center to left-center is the target. Uphill terrain makes distances deceiving. " +
      "Long hitters who find the fairway can potentially set up an eagle putt in two.",
    approachNote:
      "Third shots into this green reward precision — bunkers both sides leave little room for error. " +
      "The uphill approach means the shot will check up quickly, so take enough club. " +
      "The green is relatively receptive compared to others at Augusta."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 9  Carolina Cherry  •  Par 4  •  460 yards
     Downhill dogleg RIGHT; severe slope; pond behind green
  ────────────────────────────────────────────────────────── */
  {
    id: 9, name: "Carolina Cherry", par: 4, yards: 460, par3: false,
    description:
      "A steep downhill dogleg right where the tee shot must carry far to take advantage of the slope. " +
      "The approach plays back uphill, and the green's severe back-to-front tilt makes " +
      "anything above the hole almost impossible to putt. " +
      "Being below the hole is the only acceptable position.",
    layout: {
      fairway: "122,575 118,318 130,218 188,60 238,60 235,105 198,112 148,222 165,318 175,575",
      greenCx: 210, greenCy: 70, greenRx: 27, greenRy: 18,
      fringeRx: 33, fringeRy: 24,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 180, cy: 72, rx: 14, ry: 10 }, // left of green
        { cx: 115, cy: 385, rx: 12, ry: 8 }, // left fairway bunker
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Right-Center Fairway – best angle to follow the dogleg; short approach",  points: "148,338 178,338 175,432 146,432" },
      { color: "par",    label: "Center-Left Fairway – more difficult approach angle",                     points: "120,338 148,338 146,432 118,432" },
      { color: "par",    label: "Right Edge – workable position; must hit a cut shot in",                  points: "178,338 205,338 205,432 175,432" },
      { color: "bogey",  label: "Left Rough / Bunker – blocked approach line to green",                    points: "52,325 120,325 118,445 48,445" },
      { color: "bogey",  label: "Right Rough / Trees – trees obstruct the turn",                           points: "205,322 255,322 258,445 208,445" },
    ],
    approachZones: [
      { color: "birdie", label: "Below Hole on Green (front-right) – makeable birdie putt",                points: "186,66 232,66 232,84 186,84" },
      { color: "par",    label: "Center of Green – lag putt for par; green is fast",                       points: "186,48 232,48 232,66 186,66" },
      { color: "par",    label: "Front Fringe – chip down into green; manageable",                         points: "180,84 240,84 240,100 180,100" },
      { color: "bogey",  label: "Left Greenside Bunker – difficult shot to a fast green",                  points: "158,58 180,58 180,82 158,82" },
      { color: "bogey",  label: "ABOVE Hole on Green – very fast downhill putt; three-putt common",        points: "185,30 238,30 238,48 185,48" },
      { color: "bogey",  label: "Left / Short Rough – awkward chip with slope against you",                points: "112,55 158,55 158,88 112,88" },
    ],
    driveNote:
      "Right-center of the fairway is optimal — the downhill slope will kick the ball forward significantly. " +
      "Left side setups leave a much more difficult angle into the green. " +
      "Do not go over the ridge on the right side or the ball will run through the fairway.",
    approachNote:
      "Anything above the hole on this green is effectively a penalty stroke — the putt is nearly unplayable. " +
      "Always take less club and stay short. " +
      "The green's severe tilt means a ball at the back will often roll well past the front edge."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 10  Camellia  •  Par 4  •  495 yards
     Long downhill dogleg LEFT; wide/shallow green; left and right bunkers
  ────────────────────────────────────────────────────────── */
  {
    id: 10, name: "Camellia", par: 4, yards: 495, par3: false,
    description:
      "One of the most demanding par 4s in all of golf. Playing significantly downhill around a hard left turn, " +
      "the approach is into a wide, shallow green with bunkers both sides. " +
      "A precise tee shot to the correct side of the fairway is essential.",
    layout: {
      fairway: "125,575 120,325 88,200 62,58 108,58 112,205 168,325 175,575",
      greenCx: 86, greenCy: 70, greenRx: 34, greenRy: 15,
      fringeRx: 40, fringeRy: 21,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 58,  cy: 72, rx: 14, ry: 10 }, // left of green
        { cx: 122, cy: 72, rx: 12, ry: 8  }, // right of green
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Center-Left Fairway – wider; best angle into green",                      points: "118,338 158,338 158,442 115,442" },
      { color: "par",    label: "Center-Right Fairway – more difficult approach angle; longer",             points: "158,338 185,338 185,442 158,442" },
      { color: "par",    label: "Left Fairway Edge – tight but angle is fine",                             points: "88,338 118,338 115,442 85,442" },
      { color: "bogey",  label: "Right Rough / Trees – approach path blocked significantly",               points: "185,322 242,322 245,455 188,455" },
      { color: "bogey",  label: "Left Rough – trees constrain angle; difficult recovery",                  points: "38,322 88,322 85,455 34,455" },
    ],
    approachZones: [
      { color: "birdie", label: "Front of Green, Below Hole – two-putt or birdie chance",                  points: "60,74 118,74 118,86 60,86" },
      { color: "par",    label: "Center of Green – standard two-putt if below hole",                       points: "54,56 120,56 120,74 54,74" },
      { color: "par",    label: "Front Fringe – chip putt; par expected",                                  points: "52,86 126,86 126,102 52,102" },
      { color: "bogey",  label: "Left Bunker – buried or awkward lie; steep shot back up",                 points: "38,56 58,56 58,86 38,86" },
      { color: "bogey",  label: "Right Bunker – difficult angle on this shallow green",                    points: "120,50 145,50 145,86 120,86" },
      { color: "bogey",  label: "Long / Over Green – steep downhill chip; very hard",                      points: "52,26 122,26 122,56 52,56" },
    ],
    driveNote:
      "The left side of the fairway provides the widest approach angle to the shallow green. " +
      "The steep downhill gradient allows drives to run further than expected. " +
      "Anything right will face a severely blocked approach and significantly longer carry.",
    approachNote:
      "The wide, shallow green punishes anything short of the ideal yardage. " +
      "Left and right bunkers mean a miss in either direction leads to a difficult up-and-down. " +
      "This is considered one of the most difficult two-club-wind holes in major golf."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 11  White Dogwood  •  Par 4  •  505 yards
     Very long; Trophy Pond left of green; key Amen Corner start
  ────────────────────────────────────────────────────────── */
  {
    id: 11, name: "White Dogwood", par: 4, yards: 505, par3: false,
    description:
      "The beginning of the famed Amen Corner — one of the most difficult par 4s in major golf. " +
      "Trophy Pond lurks to the left of the green, turning any miss left into disaster. " +
      "The key strategic rule: NEVER aim left of the flag.",
    layout: {
      fairway: "128,575 122,358 110,202 108,55 132,55 132,205 168,360 172,575",
      greenCx: 118, greenCy: 68, greenRx: 28, greenRy: 19,
      fringeRx: 34, fringeRy: 25,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 152, cy: 62, rx: 14, ry: 10 }, // right of green
      ],
      water: "M 28 32 L 98 32 L 98 105 L 55 105 L 28 88 Z"  // Trophy Pond
    },
    driveZones: [
      { color: "birdie", label: "Right-Center Fairway – avoids pond line on approach; angle to right",     points: "148,358 175,358 178,445 148,445" },
      { color: "par",    label: "Center Fairway – standard position; must avoid left on approach",          points: "120,358 148,358 148,445 118,445" },
      { color: "par",    label: "Left Side – acceptable drive; but approach angles toward pond",            points: "90,358 120,358 118,445 88,445" },
      { color: "bogey",  label: "Right Rough / Trees – recovery difficult; approach blocked",              points: "175,340 238,340 242,458 178,458" },
      { color: "bogey",  label: "Left Rough / Trees – dangerously close to Amen Corner trajectory",        points: "38,340 90,340 88,458 34,458" },
    ],
    approachZones: [
      { color: "birdie", label: "Right Side of Green (safe side) – below the hole; key at Amen Corner",    points: "118,60 148,60 148,82 118,82" },
      { color: "par",    label: "Center-Upper Green – above hole, but makeable with caution",              points: "108,44 148,44 148,60 108,60" },
      { color: "par",    label: "Right Fringe – chip/putt; par standard",                                  points: "118,82 155,82 155,98 118,98" },
      { color: "bogey",  label: "TROPHY POND (Left) – ball in water; drop and bogey at minimum",           points: "28,32 98,32 98,105 28,105" },
      { color: "bogey",  label: "Right Bunker – difficult bunker shot; par is hard",                       points: "148,52 178,52 178,78 148,78" },
      { color: "bogey",  label: "Long Over Green – recovery chips into a very difficult position",         points: "105,20 152,20 152,44 105,44" },
    ],
    driveNote:
      "Right side of the fairway is strongly preferred — it angles the approach away from the pond. " +
      "Even a slightly left drive forces a fearful approach with Trophy Pond looming. " +
      "At 505 yards, most players need two solid shots just to reach approach shot range.",
    approachNote:
      "Jack Nicklaus said hole 11 is where 'The Masters begins.' " +
      "NEVER aim left — Trophy Pond collects anything missing left. " +
      "The right side of the green is the only acceptable miss. A hole-out or chip-in is needed from left rough."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 12  Golden Bell  •  Par 3  •  155 yards
     Iconic Amen Corner; Rae's Creek fronts; rear bunkers; swirling wind
  ────────────────────────────────────────────────────────── */
  {
    id: 12, name: "Golden Bell", par: 3, yards: 155, par3: true,
    description:
      "Arguably the most famous par 3 in golf. Rae's Creek fronts the narrow, shallow green " +
      "while large bunkers guard the rear. The swirling winds through Amen Corner make " +
      "club selection treacherous — one moment too much, the next too little.",
    layout: {
      fairway: "105,432 195,432 200,92 102,92",
      greenCx: 150, greenCy: 70, greenRx: 46, greenRy: 16,
      fringeRx: 52, fringeRy: 22,
      teeX: 125, teeY: 424, teeW: 50, teeH: 10,
      bunkers: [
        { cx: 110, cy: 50, rx: 22, ry: 12 }, // rear left bunker
        { cx: 198, cy: 50, rx: 20, ry: 12 }, // rear right bunker
      ],
      water: "M 88 88 L 215 88 L 215 106 L 88 106 Z"  // Rae's Creek
    },
    driveZones: null, // par 3
    approachZones: [
      { color: "birdie", label: "Center-Right of Green – best position; manageable birdie putt",           points: "148,60 196,60 196,82 148,82" },
      { color: "par",    label: "Left Half of Green – two-putt par; longer walk but doable",               points: "106,58 148,58 148,82 106,82" },
      { color: "bogey",  label: "RAE'S CREEK (Short) – water hazard; drop behind creek; double bogey+",   points: "82,86 222,86 222,112 82,112" },
      { color: "bogey",  label: "Left Rear Bunker – long blast on narrow green; bogey standard",          points: "86,36 112,36 112,62 86,62" },
      { color: "bogey",  label: "Right Rear Bunker – difficult explosion; par is the best hope",          points: "190,34 222,34 222,62 190,62" },
      { color: "bogey",  label: "Far Right / Wooded Area – penalty likely; very high number",             points: "218,56 258,56 258,88 218,88" },
    ],
    driveNote: "",
    approachNote:
      "The most famous piece of advice at Augusta: 'Take enough club.' " +
      "The swirling winds through Amen Corner can make any club wrong, so err toward the back. " +
      "Short in Rae's Creek has ended many Masters dreams — the penalty turns birdies into doubles instantly."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 13  Azalea  •  Par 5  •  510 yards
     Dogleg left; Rae's Creek all left and fronts green; go-for-it hole
  ────────────────────────────────────────────────────────── */
  {
    id: 13, name: "Azalea", par: 5, yards: 510, par3: false,
    description:
      "One of golf's most exciting risk-reward par 5s. Rae's Creek winds along the entire left side " +
      "and fronts the green. Long hitters who carry the corner and hit a clean tee shot " +
      "can go for the green in two — but a miss in the creek changes everything.",
    layout: {
      fairway: "132,575 130,335 100,198 76,60 110,60 112,202 170,335 175,575",
      greenCx: 93, greenCy: 62, greenRx: 28, greenRy: 18,
      fringeRx: 34, fringeRy: 24,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 122, cy: 62, rx: 14, ry: 10 }, // right of green
        { cx: 125, cy: 392, rx: 12, ry: 8 }, // right side lay-up bunker
      ],
      water: "M 25 28 L 72 28 L 72 205 L 45 205 L 22 175 L 18 105 L 22 58 Z M 60 80 L 130 80 L 130 98 L 60 98 Z"
    },
    driveZones: [
      { color: "birdie", label: "Right-Center Fairway (over the corner) – shortens hole; go-for-in-two possible", points: "148,345 188,345 190,438 148,438" },
      { color: "par",    label: "Center-Left Fairway – safe but longer; lay-up is the play",               points: "120,345 148,345 148,438 118,438" },
      { color: "par",    label: "Short in Fairway – conservative; three-shot strategy intact",              points: "148,440 188,440 188,492 148,492" },
      { color: "bogey",  label: "Left Rough / Rae's Creek Line – creek in play on approach",               points: "38,332 120,332 118,452 34,452" },
      { color: "bogey",  label: "Right Rough – blocked angle; lay-up only; bigger number likely",          points: "188,332 248,332 252,452 192,452" },
    ],
    approachZones: [
      { color: "birdie", label: "On Green, Below Hole – eagle putt possible; birdie very likely",          points: "72,60 120,60 120,78 72,78" },
      { color: "par",    label: "Short Right Lay-Up Area – wedge approach; standard par",                  points: "128,90 170,90 170,118 128,118" },
      { color: "par",    label: "Right Fringe / Short Side – chip to pin; par expected",                   points: "58,58 72,58 72,80 58,80" },
      { color: "bogey",  label: "RAE'S CREEK (Front of Green) – most feared shot at Augusta",              points: "58,80 132,80 132,100 58,100" },
      { color: "bogey",  label: "Long Over Green – chip from heavy rough; bogey at best",                  points: "70,26 118,26 118,60 70,60" },
      { color: "bogey",  label: "Left Creek / Steep Bank – penalty stroke; double bogey likely",           points: "22,28 72,28 72,200 22,200" },
    ],
    driveNote:
      "The ideal tee shot carries over the corner of the dogleg (right-center) to shorten the hole " +
      "and gain the best angle for a second shot at the green. " +
      "Going for it in two with Rae's Creek fronting the green is the defining Masters gamble.",
    approachNote:
      "Rae's Creek fronting the green has swallowed countless Masters contenders. " +
      "When going for it in two, the correct line is center-to-right of the green. " +
      "A well-placed lay-up to 80-100 yards leaves a full wedge and the best chance at birdie from the short game."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 14  Chinese Fir  •  Par 4  •  440 yards
     Straight; NO bunkers; most severely contoured green on the course
  ────────────────────────────────────────────────────────── */
  {
    id: 14, name: "Chinese Fir", par: 4, yards: 440, par3: false,
    description:
      "The only hole at Augusta without a bunker — but the most severely contoured green " +
      "on the entire course makes it arguably the hardest to make par. " +
      "Ball placement must be below the hole; anything above is nearly impossible to two-putt.",
    layout: {
      fairway: "122,575 178,575 180,388 178,198 175,52 138,52 118,198 118,388",
      greenCx: 155, greenCy: 70, greenRx: 30, greenRy: 20,
      fringeRx: 36, fringeRy: 26,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [], // No bunkers!
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Center Fairway – open approach; choose club for ideal distance",          points: "126,358 175,358 178,448 123,448" },
      { color: "par",    label: "Right Fairway Edge – slightly worse approach angle",                      points: "175,358 208,358 210,448 175,448" },
      { color: "par",    label: "Left Fairway Edge – manageable; trees can interfere",                    points: "93,358 126,358 123,448 90,448" },
      { color: "bogey",  label: "Right Rough – pine straw; recovery approach to contoured green",         points: "208,336 265,336 268,462 212,462" },
      { color: "bogey",  label: "Left Rough – blocked line; approach complicated by slope",               points: "36,336 93,336 90,462 32,462" },
    ],
    approachZones: [
      { color: "birdie", label: "Front-Center, BELOW HOLE – the only acceptable position; birdie real",   points: "128,72 180,72 180,88 128,88" },
      { color: "par",    label: "Center of Green – makeable if pin position is mid-level",                points: "128,55 180,55 180,72 128,72" },
      { color: "bogey",  label: "ABOVE THE HOLE – three-putt almost guaranteed; brutal slope",            points: "125,38 182,38 182,55 125,55" },
      { color: "bogey",  label: "Right Rough – chip against the slope; bogey expected",                   points: "180,52 220,52 220,88 180,88" },
      { color: "bogey",  label: "Left Rough – chip to severely sloped surface; bogey expected",           points: "92,52 128,52 128,88 92,88" },
      { color: "bogey",  label: "Long Over Green – massive undulation; recovery nearly impossible",        points: "124,20 184,20 184,38 124,38" },
    ],
    driveNote:
      "No bunkers makes the tee shot look straightforward, but the green's severity means " +
      "approach angle is critically important. The center of the fairway provides the most options. " +
      "Identify the pin position before hitting the approach to target the correct section of the green.",
    approachNote:
      "This green is the most demanding putting surface at Augusta. " +
      "NEVER be above the hole — the green tilts so severely that a 5-foot putt from above the hole " +
      "can easily roll 20-30 feet past. The lower half of the green is the only safe landing zone."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 15  Firethorn  •  Par 5  •  530 yards
     Risk-reward; pond fronts green; classic go-for-it hole
  ────────────────────────────────────────────────────────── */
  {
    id: 15, name: "Firethorn", par: 5, yards: 530, par3: false,
    description:
      "One of the most exciting par 5s in golf. A large pond guards the front of the green, " +
      "creating a classic risk-reward dilemma on the second shot for long hitters. " +
      "The gallery on 15 is always watching for eagles, birdies — and heartbreaking splashes.",
    layout: {
      fairway: "122,575 178,575 178,388 168,225 150,118 148,46 118,46 115,115 125,220 118,388",
      greenCx: 148, greenCy: 58, greenRx: 40, greenRy: 20,
      fringeRx: 46, fringeRy: 26,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 198, cy: 52, rx: 12, ry: 9 },  // right rear bunker
      ],
      water: "M 92 78 L 205 78 L 205 104 L 92 104 Z"  // Pond in front of green
    },
    driveZones: [
      { color: "birdie", label: "Center Fairway – enables go-for-it second shot or clean lay-up",         points: "122,352 178,352 178,445 120,445" },
      { color: "par",    label: "Right Fairway Edge – slightly longer; lay-up only",                       points: "178,352 212,352 215,448 178,448" },
      { color: "par",    label: "Left Fairway Edge – angle to pond is workable",                           points: "90,352 122,352 120,448 86,448" },
      { color: "bogey",  label: "Right Rough / Trees – recovery needed; second shot complicated",          points: "212,332 265,332 268,458 215,458" },
      { color: "bogey",  label: "Left Rough – trees in line; lay-up options restricted",                   points: "38,332 90,332 86,458 34,458" },
    ],
    approachZones: [
      { color: "birdie", label: "On Green Over Pond – eagle putt in play; birdie highly likely",           points: "110,44 188,44 188,74 110,74" },
      { color: "par",    label: "Lay-Up Right (100-120 yds) – ideal short wedge approach; birdie possible", points: "155,104 208,104 208,145 155,145" },
      { color: "par",    label: "Lay-Up Left of Pond – wedge in; par expected",                            points: "88,104 128,104 128,145 88,145" },
      { color: "bogey",  label: "IN THE POND – penalty drop; bogey at best; disaster stroke count",        points: "92,78 205,78 205,104 92,104" },
      { color: "bogey",  label: "Right Rear Bunker – downhill bunker shot to a fast green",               points: "188,40 218,40 218,74 188,74" },
      { color: "bogey",  label: "Long Over Green – ball rolls away; difficult recovery",                   points: "108,18 190,18 190,44 108,44" },
    ],
    driveNote:
      "Center fairway gives all options on the second shot. " +
      "Long hitters with a clean lie can challenge the green in two, carrying the pond. " +
      "From the rough, going for the green is too risky — the pond has a 'magnetic' quality at Augusta.",
    approachNote:
      "The defining strategic decision of the Masters. " +
      "Going for it in two: the ball must clear the pond (about 15-20 yards carry over water to the flag). " +
      "A miss right or short goes in the water; a miss long rolls away from the green. " +
      "The safe lay-up leaves a short wedge — many Masters titles have been won and lost on this decision."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 16  Redbud  •  Par 3  •  170 yards
     Large pond LEFT; sloped green feeds right-to-left; famous fan favorite
  ────────────────────────────────────────────────────────── */
  {
    id: 16, name: "Redbud", par: 3, yards: 170, par3: true,
    description:
      "One of the most visually beautiful and strategically rewarding par 3s in golf. " +
      "A large pond occupies the left side, and the green slopes dramatically from right to left. " +
      "The right-side target can feed the ball toward multiple pin positions — " +
      "the source of many legendary holes-in-one and incredible moments.",
    layout: {
      fairway: "148,432 198,432 205,48 142,48",
      greenCx: 178, greenCy: 68, greenRx: 52, greenRy: 22,
      fringeRx: 58, fringeRy: 28,
      teeX: 148, teeY: 424, teeW: 44, teeH: 10,
      bunkers: [
        { cx: 236, cy: 62, rx: 14, ry: 10 }, // rear right bunker
      ],
      water: "M 25 26 L 128 26 L 128 105 L 42 105 L 22 78 L 18 46 Z"  // Large pond left
    },
    driveZones: null, // par 3
    approachZones: [
      { color: "birdie", label: "Right Side of Green – ball will feed LEFT toward the hole; birdie likely",  points: "180,52 230,52 230,84 180,84" },
      { color: "par",    label: "Center of Green – depends on pin position; two-putt par expected",          points: "140,52 180,52 180,84 140,84" },
      { color: "bogey",  label: "IN THE POND (Left) – water hazard; drop and bogey at best; double lurks",  points: "22,26 128,26 128,108 22,108" },
      { color: "bogey",  label: "Rear Right Bunker – difficult downhill blast; shot feeds off green",        points: "224,46 254,46 254,78 224,78" },
      { color: "bogey",  label: "Long Over Green – recovery chip is downhill on very fast surface",          points: "138,20 232,20 232,52 138,52" },
      { color: "bogey",  label: "Short Right / Fringe – chip with slope against; makeable but risky",        points: "196,84 240,84 240,108 196,108" },
    ],
    driveNote: "",
    approachNote:
      "The green's right-to-left tilt is the strategic key. " +
      "Aim to the right half — the ball will gather speed and feed toward any left-side pin. " +
      "The pond is the primary hazard; any shot even slightly drawn risks the water. " +
      "Many iconic Masters moments have happened here, including the famous 1992 chip-in by Fred Couples staying dry."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 17  Nandina  •  Par 4  •  440 yards
     Slight dogleg left; approach to small green; difficult pin positions
  ────────────────────────────────────────────────────────── */
  {
    id: 17, name: "Nandina", par: 4, yards: 440, par3: false,
    description:
      "A classic par 4 with a slight dogleg left and a small, tricky green. " +
      "The left side of the fairway provides the best angle to approach a challenging pin placement. " +
      "Bunkers left and right of the green mean precision on the approach is essential.",
    layout: {
      fairway: "125,575 125,362 112,198 115,52 148,52 148,202 168,362 168,575",
      greenCx: 130, greenCy: 68, greenRx: 26, greenRy: 18,
      fringeRx: 32, fringeRy: 24,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 100, cy: 68, rx: 13, ry: 9 },  // left of green
        { cx: 162, cy: 62, rx: 11, ry: 8 },  // right of green
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Left-Center Fairway – best approach angle; sets up ideal shot",           points: "114,358 150,358 148,448 112,448" },
      { color: "par",    label: "Right-Center Fairway – slightly worse angle; longer into green",           points: "150,358 180,358 180,448 148,448" },
      { color: "par",    label: "Left Edge – tight; trees close but angle is fine",                        points: "85,358 114,358 112,448 82,448" },
      { color: "bogey",  label: "Right Rough / Trees – approach angle blocked; bogey expected",            points: "180,338 242,338 245,458 182,458" },
      { color: "bogey",  label: "Left Rough / Trees – pine straw; difficult recovery angle",               points: "36,338 85,338 82,458 32,458" },
    ],
    approachZones: [
      { color: "birdie", label: "Front-Center Green, Below Hole – makeable birdie look",                   points: "108,68 152,68 152,84 108,84" },
      { color: "par",    label: "Upper Green – two-putt manageable; don't be far above",                   points: "108,52 152,52 152,68 108,68" },
      { color: "par",    label: "Right Side of Green – acceptable position; long putt",                    points: "152,54 175,54 175,82 152,82" },
      { color: "bogey",  label: "Left Bunker – tough shot; small green hard to hold",                      points: "78,52 102,52 102,78 78,78" },
      { color: "bogey",  label: "Right Bunker / Long – poor angle from this side",                         points: "162,52 188,52 188,78 162,78" },
      { color: "bogey",  label: "Long Over Green – chip back down very difficult",                         points: "106,22 162,22 162,52 106,52" },
    ],
    driveNote:
      "Left-center of the fairway is the target — it opens up the approach angle to this small green. " +
      "The right rough is tight against trees, making recovery shots from there very difficult. " +
      "Ideal approach distance is 140-170 yards with a mid-iron.",
    approachNote:
      "This small green rewards precision above all else. Being below the hole is critical. " +
      "The bunkers left and right give this hole its bite — a miss in either direction leads to " +
      "a very tricky up-and-down. The right approach angle (from the left fairway) is essential."
  },

  /* ──────────────────────────────────────────────────────────
     HOLE 18  Holly  •  Par 4  •  465 yards
     Uphill dogleg left; fairway bunkers both sides; iconic finish
  ────────────────────────────────────────────────────────── */
  {
    id: 18, name: "Holly", par: 4, yards: 465, par3: false,
    description:
      "The iconic finishing hole of the Masters — an uphill dogleg left with " +
      "fairway bunkers threatening on both sides. The amphitheater green is visible from far below, " +
      "and the pressure of finishing in front of the patrons makes it one of golf's ultimate tests.",
    layout: {
      fairway: "125,575 122,368 110,198 112,52 152,52 155,202 175,368 175,575",
      greenCx: 132, greenCy: 68, greenRx: 28, greenRy: 20,
      fringeRx: 34, fringeRy: 26,
      teeX: 130, teeY: 568, teeW: 40, teeH: 10,
      bunkers: [
        { cx: 108, cy: 370, rx: 16, ry: 10 }, // left fairway bunker
        { cx: 188, cy: 365, rx: 13, ry: 9 },  // right fairway bunker
        { cx: 170, cy: 62,  rx: 12, ry: 9 },  // right of green
        { cx: 155, cy: 42,  rx: 10, ry: 8 },  // far right (Eisenhower Tree area)
      ],
      water: null
    },
    driveZones: [
      { color: "birdie", label: "Center Fairway (between bunkers) – perfect position; short iron in",       points: "126,358 172,358 172,442 124,442" },
      { color: "par",    label: "Left Side – slightly left; must avoid or escape left bunker",              points: "98,358 126,358 124,442 95,442" },
      { color: "par",    label: "Right Side – harder angle; uphill approach is difficult",                  points: "172,358 200,358 202,442 172,442" },
      { color: "bogey",  label: "LEFT FAIRWAY BUNKER – blocked approach; must punch out sideways",          points: "88,350 120,350 120,388 88,388" },
      { color: "bogey",  label: "RIGHT FAIRWAY BUNKER – must lay up; longer approach from rough",           points: "178,344 210,344 210,382 178,382" },
      { color: "bogey",  label: "Left Deep Rough – trees; recovery only",                                   points: "38,335 88,335 85,455 34,455" },
    ],
    approachZones: [
      { color: "birdie", label: "Front-Center Green, Below Hole – inside birdie range",                    points: "110,72 155,72 155,86 110,86" },
      { color: "par",    label: "Left Side of Green – two-putt for par standard",                          points: "108,52 132,52 132,86 108,86" },
      { color: "par",    label: "Right Side of Green – manageable approach; two-putt",                     points: "132,52 162,52 162,86 132,86" },
      { color: "bogey",  label: "Right Greenside Bunker – difficult uphill blast; bogey likely",           points: "162,38 198,38 198,76 162,76" },
      { color: "bogey",  label: "Left Rough / Slope – chip on uphill slope; tricky",                       points: "78,55 108,55 108,90 78,90" },
      { color: "bogey",  label: "Long Over Green – amphitheater can help, but chip back is hard",          points: "108,22 162,22 162,52 108,52" },
    ],
    driveNote:
      "The most important tee shot at Augusta. The fairway bunkers on both sides are the defining hazard. " +
      "Split the bunkers — center fairway gives a clear uphill iron into the amphitheater green. " +
      "In the bunkers, the uphill approach angle is nearly impossible to control. " +
      "Champions have won and lost the green jacket on this tee shot.",
    approachNote:
      "The uphill approach into the amphitheater green is one of the most pressure-filled moments in golf. " +
      "The green slopes from back to front, so being below the hole is still important. " +
      "The right bunker catches many approaches — the blast from there plays into a difficult slope. " +
      "In a one-shot contest, this is a birdie hole — the green is receptive to approach shots."
  }
];
