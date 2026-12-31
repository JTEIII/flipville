(function () {
  const a = document.createElement("link").relList;
  if (a && a.supports && a.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
  new MutationObserver((s) => {
    for (const i of s)
      if (i.type === "childList")
        for (const o of i.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(s) {
    const i = {};
    return (
      s.integrity && (i.integrity = s.integrity),
      s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function r(s) {
    if (s.ep) return;
    s.ep = !0;
    const i = n(s);
    fetch(s.href, i);
  }
})();
function me(t) {
  return t === "F"
    ? "rustbelt"
    : t === "D"
      ? "willow"
      : t === "C"
        ? "maple"
        : t === "B"
          ? "lakeside"
          : "crown";
}
function be(t, a = !1) {
  return a || t >= 0.92 ? "done" : t >= 0.12 ? "rehab" : "trashed";
}
function Fe(t, a, n = !1) {
  return `house-${me(t)}-${be(a, n)}`;
}
function Pe(t) {
  return t === "worry" || t === "think"
    ? "hal-worried"
    : t === "proud"
      ? "hal-proud"
      : t === "facepalm"
        ? "hal-facepalm"
        : "hal-happy";
}
let q = "cozy";
function ge() {
  return q;
}
function Ee() {
  const t = new URLSearchParams(location.search).get("style");
  if (t === "cozy" || t === "iso") {
    q = t;
    return;
  }
  try {
    const a = localStorage.getItem("flipville-style");
    (a === "cozy" || a === "iso") && (q = a);
  } catch {}
}
function Oe(t) {
  q = t;
  try {
    localStorage.setItem("flipville-style", t);
  } catch {}
}
function g(t, a = 1, n = "", r = "") {
  const s = r.replace(/"/g, "");
  return `<img class="art ${n}" src="assets/${q}/${t}.png" alt="${s}" draggable="false">`;
}
const Ye = {
  cash: "icon-cash",
  credit: "icon-credit",
  rep: "icon-star",
  time: "icon-clock",
  home: "icon-house",
  town: "icon-house",
  door: "icon-house",
  bank: "icon-bank",
  book: "icon-book",
  hammer: "icon-hammer",
  lock: "prop-lock-badge",
};
function $(t) {
  return g(Ye[t] ?? "icon-house", 1, "ico", "");
}
function Q(t, a = 2) {
  return g(Pe(t), a, "hal", "Handy Hal");
}
function qe(t) {
  return g(`life-${t}`, 2, "life", t);
}
function S(t, a, n = 2, r = !1) {
  return g(Fe(t, a, r), n, "house", `${me(t)} ${be(a, r)}`);
}
const ye = [
    {
      id: "doctor",
      name: "Doctor",
      role: "W-2 income",
      blurb:
        "About $90k liquid, a big paycheck, and maybe student loans. A few hours a week.",
      hal: "You can qualify. You cannot camp on a job site. Pay a manager, and do not overpay for speed.",
      cash: 9e4,
      credit: 740,
      actions: 2,
      rehabSkill: 12,
      dealSkill: 22,
      reputation: 8,
      w2: 33e4,
      surplus: 6e3,
      debt: 25e4,
      debtPayment: 2800,
      rehabDiscount: 0,
      estimateMiss: 0.22,
      mls: !1,
      selfPerform: !1,
      commissionWaiver: 0,
    },
    {
      id: "contractor",
      name: "Contractor",
      role: "Trades",
      blurb:
        "About $30k cash. Your rehab invoice is cost, roughly 70% of a retail bid.",
      hal: "Your edge is the work. Materials still cost money. Do not let a lender spend the spread.",
      cash: 3e4,
      credit: 710,
      actions: 4,
      rehabSkill: 74,
      dealSkill: 34,
      reputation: 10,
      w2: 12e4,
      surplus: 2400,
      debt: 0,
      debtPayment: 0,
      rehabDiscount: 0.3,
      estimateMiss: 0.06,
      mls: !1,
      selfPerform: !0,
      commissionWaiver: 0,
    },
    {
      id: "agent",
      name: "Agent",
      role: "Sales",
      blurb:
        "About $20k cash. Lumpy commissions. You see the MLS and can waive your side of the fee.",
      hal: "Trust the comps. Walk the house before you believe a rehab number. Wholetail the light ones.",
      cash: 2e4,
      credit: 700,
      actions: 4,
      rehabSkill: 26,
      dealSkill: 74,
      reputation: 16,
      w2: 59e3,
      surplus: 1800,
      debt: 0,
      debtPayment: 0,
      rehabDiscount: 0,
      estimateMiss: 0.16,
      mls: !0,
      selfPerform: !1,
      commissionWaiver: 0.0275,
    },
    {
      id: "kid",
      name: "New grad",
      role: "Time-rich",
      blurb:
        "About $1,200 cash, no credit score, and more hours than anyone else.",
      hal: "You cannot buy a house yet. Wholesale a contract. The first fee is the whole lesson.",
      cash: 1200,
      credit: 0,
      actions: 8,
      rehabSkill: 6,
      dealSkill: 10,
      reputation: 0,
      w2: 0,
      surplus: 0,
      debt: 0,
      debtPayment: 0,
      rehabDiscount: 0,
      estimateMiss: 0.32,
      mls: !1,
      selfPerform: !1,
      commissionWaiver: 0,
    },
  ],
  ve = [
    {
      id: "cash",
      name: "Savings",
      blurb: "Your cash. No interest. Capped at whatever is in the account.",
      minCredit: 0,
      minRep: 0,
      needsW2: !1,
      needsDoors: 0,
      endgame: !1,
      rate: 0,
      points: 0,
      ltv: 0,
      rehabLtc: 0,
      termMonths: 0,
      interestOnly: !1,
    },
    {
      id: "cards",
      name: "Credit cards",
      blurb: "Fast and poisonous. 24% and a hard cap. A bridge, not a plan.",
      minCredit: 650,
      minRep: 0,
      needsW2: !1,
      needsDoors: 0,
      endgame: !1,
      rate: 0.24,
      points: 0,
      ltv: 0,
      rehabLtc: 0,
      termMonths: 0,
      interestOnly: !0,
    },
    {
      id: "heloc",
      name: "HELOC",
      blurb:
        "Borrow against a house you already own. Your home is the collateral.",
      minCredit: 680,
      minRep: 0,
      needsW2: !0,
      needsDoors: 0,
      endgame: !1,
      rate: 0.09,
      points: 0,
      ltv: 0.85,
      rehabLtc: 0,
      termMonths: 120,
      interestOnly: !0,
    },
    {
      id: "hard",
      name: "Hard money",
      blurb:
        "Short, expensive, and based on the deal. Example 11% interest-only, 2 points, about 90% of price.",
      minCredit: 620,
      minRep: 0,
      needsW2: !1,
      needsDoors: 0,
      endgame: !1,
      rate: 0.11,
      points: 0.02,
      ltv: 0.9,
      rehabLtc: 1,
      termMonths: 12,
      interestOnly: !0,
    },
    {
      id: "private",
      name: "Private lender",
      blurb:
        "A person who trusts you. Better rate. Unlocks with reputation, not a credit score.",
      minCredit: 0,
      minRep: 28,
      needsW2: !1,
      needsDoors: 1,
      endgame: !1,
      rate: 0.09,
      points: 0.01,
      ltv: 0.8,
      rehabLtc: 0.8,
      termMonths: 18,
      interestOnly: !0,
    },
    {
      id: "gap",
      name: "Gap funding",
      blurb:
        "Second money behind a first lender. Pricey. All-in still has to stay under the ARV.",
      minCredit: 620,
      minRep: 20,
      needsW2: !1,
      needsDoors: 1,
      endgame: !1,
      rate: 0.15,
      points: 0.02,
      ltv: 0.15,
      rehabLtc: 0,
      termMonths: 12,
      interestOnly: !0,
    },
    {
      id: "partner",
      name: "Partner / JV",
      blurb:
        "They bring cash. You split the profit in half. Pick them carefully.",
      minCredit: 0,
      minRep: 12,
      needsW2: !1,
      needsDoors: 0,
      endgame: !1,
      rate: 0,
      points: 0,
      ltv: 1,
      rehabLtc: 1,
      termMonths: 0,
      interestOnly: !1,
    },
    {
      id: "dscr",
      name: "DSCR",
      blurb:
        "The rent qualifies, not your paycheck. The BRRRR refinance lives here.",
      minCredit: 660,
      minRep: 8,
      needsW2: !1,
      needsDoors: 0,
      endgame: !1,
      rate: 0.075,
      points: 0.01,
      ltv: 0.75,
      rehabLtc: 0,
      termMonths: 360,
      interestOnly: !1,
    },
    {
      id: "conventional",
      name: "Conventional",
      blurb:
        "Bank loan on W-2 income. Example rate 7.2%. Wants credit and a paycheck.",
      minCredit: 700,
      minRep: 0,
      needsW2: !0,
      needsDoors: 0,
      endgame: !1,
      rate: 0.072,
      points: 0,
      ltv: 0.8,
      rehabLtc: 0,
      termMonths: 360,
      interestOnly: !1,
    },
    {
      id: "syndication",
      name: "Syndication",
      blurb:
        "Raise from many people. Legal cost up front. The endgame, not deal number two.",
      minCredit: 700,
      minRep: 70,
      needsW2: !1,
      needsDoors: 10,
      endgame: !0,
      rate: 0.08,
      points: 0,
      ltv: 0.7,
      rehabLtc: 0,
      termMonths: 60,
      interestOnly: !1,
    },
  ],
  je = [
    {
      id: "wholesale",
      name: "Wholesale",
      blurb: "Contract and assign. A fee, no rehab, a few weeks.",
    },
    {
      id: "wholetail",
      name: "Wholetail",
      blurb: "Light fixes only, then sell. Paint, clean, yard.",
    },
    {
      id: "flip",
      name: "Fix and flip",
      blurb: "Full scope, retail sale. Months, not weeks.",
    },
    {
      id: "hold",
      name: "Buy and hold",
      blurb: "Rent it. Wealth here is slow and boring, which is the point.",
    },
    {
      id: "brrrr",
      name: "BRRRR / refi",
      blurb: "Rehab, rent, refinance, see if your cash comes back.",
    },
  ],
  P = [
    {
      id: "demo",
      name: "Demo & dumpsters",
      light: 1500,
      med: 3e3,
      full: 6e3,
      days: [1, 2, 4],
    },
    {
      id: "paint",
      name: "Paint & drywall",
      light: 3500,
      med: 7500,
      full: 13e3,
      days: [3, 5, 8],
    },
    {
      id: "floors",
      name: "Floors",
      light: 4e3,
      med: 8e3,
      full: 12e3,
      days: [3, 4, 6],
    },
    {
      id: "kitchen",
      name: "Kitchen",
      light: 3e3,
      med: 1e4,
      full: 25e3,
      days: [5, 10, 15],
    },
    {
      id: "bath",
      name: "Baths",
      light: 1250,
      med: 8e3,
      full: 18e3,
      days: [3, 8, 14],
    },
    {
      id: "roof",
      name: "Roof",
      light: 1e3,
      med: 5e3,
      full: 11450,
      days: [1, 2, 4],
    },
    {
      id: "hvac",
      name: "HVAC",
      light: 1e3,
      med: 3500,
      full: 7500,
      days: [1, 1, 2],
    },
    {
      id: "systems",
      name: "Plumbing & electrical",
      light: 1e3,
      med: 3800,
      full: 16e3,
      days: [1, 3, 6],
    },
    {
      id: "finish",
      name: "Fixtures, windows, yard",
      light: 3e3,
      med: 10200,
      full: 25e3,
      days: [2, 5, 8],
    },
  ],
  He = [
    {
      id: "crown",
      name: "Crown Hill",
      tier: "A",
      blurb: "Tile roofs and a view. Rent rarely covers the loan.",
      sky: "#f6d59a",
      ground: "#e7c48a",
    },
    {
      id: "lakeside",
      name: "Lakeside",
      tier: "B",
      blurb: "Palms and buyers who open every cabinet.",
      sky: "#9fd4ef",
      ground: "#d7c49a",
    },
    {
      id: "maple",
      name: "Maple Heights",
      tier: "C",
      blurb: "The flip sweet spot. Finish level matters.",
      sky: "#f3d7a4",
      ground: "#e4c48a",
    },
    {
      id: "willow",
      name: "Willow Creek",
      tier: "D",
      blurb: "First-time landlords and tired rentals.",
      sky: "#d5eccf",
      ground: "#cbb98a",
    },
    {
      id: "rust",
      name: "Rust Belt",
      tier: "F",
      blurb: "Wholesale country. Thin comps, fast lessons.",
      sky: "#f2c2a0",
      ground: "#c4a574",
    },
  ],
  ke = [
    {
      id: "cinder",
      hood: "rust",
      address: "12 Cinder Ln",
      tier: "F",
      ask: 128e3,
      arv: 23e4,
      rent: 1450,
      taxYear: 1490,
      scale: 0.7,
      motivated: !0,
      surprise: 9e3,
      surpriseName: "Slab leak",
      story:
        "Tired landlord. Distressed as-is price. The empty pool is not the surprise.",
      hue: "#e7d3b5",
    },
    {
      id: "rail",
      hood: "rust",
      address: "8 Rail Spur Rd",
      tier: "F",
      ask: 112e3,
      arv: 205e3,
      rent: 1950,
      taxYear: 1320,
      scale: 0.58,
      motivated: !0,
      surprise: 4500,
      surpriseName: "Termites",
      story:
        "Small stucco. A BRRRR only works if the refi is modest and the rent holds.",
      hue: "#f0d8b0",
    },
    {
      id: "cattail",
      hood: "willow",
      address: "9 Cattail Ct",
      tier: "D",
      ask: 236e3,
      arv: 34e4,
      rent: 1820,
      taxYear: 2040,
      scale: 0.88,
      motivated: !1,
      surprise: 6e3,
      surpriseName: "Bad panel",
      story: "Entry retail once it is clean. A 7.2% loan barely breathes.",
      hue: "#f4e6cf",
    },
    {
      id: "bend",
      hood: "willow",
      address: "55 Willow Bend",
      tier: "D",
      ask: 168e3,
      arv: 292e3,
      rent: 1740,
      taxYear: 1950,
      scale: 0.8,
      motivated: !0,
      surprise: 3500,
      surpriseName: "Water heater",
      story:
        "Light cosmetic work. A wholetail if you do not rebuild the kitchen.",
      hue: "#f7efe2",
    },
    {
      id: "birch",
      hood: "maple",
      address: "33 Birch Ln",
      tier: "C",
      ask: 318e3,
      arv: 465e3,
      rent: 2180,
      taxYear: 2790,
      scale: 1,
      motivated: !1,
      surprise: 8e3,
      surpriseName: "Soft roof decking",
      story:
        "Mid-market flip. The median sale in town is about $445k. This is that world.",
      hue: "#fbf6ee",
    },
    {
      id: "redbud",
      hood: "maple",
      address: "6 Redbud Ct",
      tier: "C",
      ask: 295e3,
      arv: 44e4,
      rent: 2080,
      taxYear: 2640,
      scale: 0.95,
      motivated: !1,
      surprise: 5e3,
      surpriseName: "Cast-iron drain",
      story:
        "Quiet block near the metro median. Buyers can smell a cheap rehab.",
      hue: "#f3eadb",
    },
    {
      id: "pier",
      hood: "lakeside",
      address: "90 Pier St",
      tier: "B",
      ask: 455e3,
      arv: 54e4,
      rent: 2520,
      taxYear: 3240,
      scale: 1.15,
      motivated: !1,
      surprise: 7500,
      surpriseName: "Failing AC",
      story:
        "Upper mid. Palms, tile, and a rent that will not carry a sloppy loan.",
      hue: "#f7f3ea",
    },
    {
      id: "cove",
      hood: "lakeside",
      address: "7 Cove Ln",
      tier: "B",
      ask: 43e4,
      arv: 51e4,
      rent: 2400,
      taxYear: 3060,
      scale: 1.08,
      motivated: !1,
      surprise: 4e3,
      surpriseName: "Subfloor",
      story:
        "Finish level is the spread. Heat wears the roof and the condenser out.",
      hue: "#f0e6d4",
    },
    {
      id: "estate",
      hood: "crown",
      address: "18 Estate Ridge",
      tier: "A",
      ask: 82e4,
      arv: 98e4,
      rent: 3700,
      taxYear: 6860,
      scale: 1.4,
      motivated: !1,
      surprise: 16e3,
      surpriseName: "Unpermitted addition",
      story:
        "High tier, not a trophy estate. Rent is a rounding error on the loan.",
      hue: "#f7f4ee",
    },
    {
      id: "regent",
      hood: "crown",
      address: "9 Regent Way",
      tier: "A",
      ask: 91e4,
      arv: 112e4,
      rent: 4200,
      taxYear: 7840,
      scale: 1.55,
      motivated: !1,
      surprise: 22e3,
      surpriseName: "Mold behind the bath",
      story:
        "The top of the example range. Levering this is a bet on appreciation.",
      hue: "#efe8dc",
    },
  ],
  Ue = [
    {
      term: "ARV",
      text: "After-repair value. What it should sell for fixed, from recent sold comps. Not a list price.",
    },
    {
      term: "MAO",
      text: "Maximum allowable offer. A common flip rule is 70% of ARV minus repairs.",
    },
    {
      term: "Cap rate",
      text: "NOI divided by price. NOI is rent minus vacancy and expenses, before the mortgage.",
    },
    {
      term: "CoC",
      text: "Cash-on-cash. Annual cash flow after debt, divided by the cash you left in the deal.",
    },
    {
      term: "DSCR",
      text: "NOI divided by the annual debt payment. Many rental loans want about 1.20 or better.",
    },
    {
      term: "1% rule",
      text: "Monthly rent at least 1% of price. A screen, not a law. Many sunny markets miss it.",
    },
    {
      term: "50% rule",
      text: "About half of rent disappears into vacancy, maintenance, capex, and management before debt.",
    },
    {
      term: "BRRRR",
      text: "Buy, rehab, rent, refinance, repeat. The refinance is often 70–75% of the new appraisal.",
    },
    {
      term: "Points",
      text: "Upfront lender fee. One point is 1% of the loan, paid at closing.",
    },
    {
      term: "LTV",
      text: "Loan divided by value. Hard money also watches loan-to-cost and a cap against ARV.",
    },
  ];
function Ve(t) {
  const a = ye.find((n) => n.id === t);
  if (!a) throw new Error(`Unknown character ${t}`);
  return a;
}
function m(t) {
  const a = ke.find((n) => n.id === t);
  if (!a) throw new Error(`Unknown listing ${t}`);
  return a;
}
function $e(t) {
  const a = He.find((n) => n.id === t);
  if (!a) throw new Error(`Unknown hood ${t}`);
  return a;
}
function ne(t) {
  const a = ve.find((n) => n.id === t);
  if (!a) throw new Error(`Unknown funding ${t}`);
  return a;
}
function ze(t) {
  const a = {
    name: "Balanced market",
    price: 1,
    rent: 1,
    rate30: 0.072,
    dom: 59,
    supply: 6.4,
    insurance: 1,
    materials: 1,
    hot: !1,
    crash: !1,
    cold: !1,
    appraisalGap: !1,
    vacancy: !1,
  };
  return (
    t >= 4 && t < 18 && ((a.materials = 1.3), (a.name = "Materials +30%")),
    t >= 6 &&
      t < 12 &&
      ((a.price = 0.88),
      (a.rent = 0.95),
      (a.rate30 = 0.078),
      (a.dom = 74),
      (a.supply = 5.2),
      (a.cold = !0),
      (a.name = "Cold market, about −12%")),
    t >= 14 &&
      t < 22 &&
      ((a.price = 1.24),
      (a.rent = 1.06),
      (a.rate30 = 0.062),
      (a.dom = 18),
      (a.supply = 1.3),
      (a.materials = Math.max(a.materials, 1.18)),
      (a.hot = !0),
      (a.cold = !1),
      (a.appraisalGap = !0),
      (a.name = "Hot market, DOM 18")),
    t >= 22 &&
      t < 36 &&
      ((a.rate30 = 0.102),
      (a.price = 0.93),
      (a.dom = 72),
      (a.supply = 6.8),
      (a.hot = !1),
      (a.cold = !0),
      (a.appraisalGap = !1),
      (a.name = "Rate shock, +3 points")),
    t >= 32 &&
      t < 44 &&
      ((a.insurance = 1.55), t >= 36 && (a.name = "Insurance +55%")),
    t >= 38 &&
      t < 44 &&
      ((a.rent = 0.9),
      (a.vacancy = !0),
      (a.name = "Vacancy, about two months")),
    t >= 48 &&
      t < 64 &&
      ((a.price = 0.68),
      (a.rent = 0.9),
      (a.rate30 = 0.086),
      (a.dom = 95),
      (a.supply = 9),
      (a.insurance = 1.25),
      (a.crash = !0),
      (a.cold = !0),
      (a.hot = !1),
      (a.name = "Crash, first leg")),
    t >= 64 &&
      t < 84 &&
      ((a.price = 0.5),
      (a.rent = 0.82),
      (a.rate30 = 0.09),
      (a.dom = 120),
      (a.supply = 12),
      (a.insurance = 1.45),
      (a.materials = 0.92),
      (a.crash = !0),
      (a.cold = !0),
      (a.hot = !1),
      (a.name = "Crash, about −50%")),
    t >= 84 &&
      t < 96 &&
      ((a.price = 0.44),
      (a.rent = 0.78),
      (a.rate30 = 0.094),
      (a.dom = 130),
      (a.supply = 14),
      (a.insurance = 1.7),
      (a.crash = !0),
      (a.cold = !0),
      (a.name = "Crash trough, about −56%")),
    a
  );
}
function f(t) {
  const a = Math.round(t);
  return (a < 0 ? "-" : "") + "$" + Math.abs(a).toLocaleString("en-US");
}
function w(t, a) {
  return Math.round(t / a) * a;
}
function we(t, a, n, r) {
  const s = a === 0 ? t.light : a === 1 ? t.med : t.full;
  return w(s * n * r, 50);
}
function Ge(t, a) {
  return t.days[a];
}
function B(t, a, n = 1) {
  return P.reduce((r, s, i) => r + we(s, t[i] ?? 1, a, n), 0);
}
function Je(t) {
  return P.reduce((a, n, r) => a + Ge(n, t[r] ?? 1), 0);
}
function j(t, a) {
  return w(t * (1 - a.rehabDiscount), 50);
}
function Ke(t, a, n, r) {
  const s = a.estimateMiss * (n ? 0.35 : 1) * (1 - Math.min(r, 100) / 140);
  return w(t * (1 + s), 100);
}
function re(t, a) {
  return w(t * 0.7 - a, 100);
}
function K(t) {
  return w(t * 0.04, 50);
}
function _e(t, a) {
  const n = Math.max(0, 0.055 - a.commissionWaiver),
    r = w(t * n, 50),
    s = w(t * 0.0125, 50);
  return { commission: r, other: s, total: r + s };
}
function H(t, a, n, r) {
  if (t <= 0) return 0;
  if (r || n <= 0) return w((t * a) / 12, 1);
  const s = a / 12,
    i = (t * s) / (1 - Math.pow(1 + s, -n));
  return w(i, 1);
}
function N(t, a, n) {
  const r = t * 0.076,
    s = (a * 0.006) / 12,
    i = (2600 * n) / 12,
    o = t * 0.15,
    c = t - r - s - i - o;
  return {
    vacancy: r,
    tax: s,
    insurance: i,
    upkeep: o,
    noiMonth: c,
    noiYear: c * 12,
  };
}
function xe(t, a) {
  return a <= 0 ? 99 : t / a;
}
function Qe(t, a, n, r, s, i, o, c, p) {
  const l = ne(t),
    v = (Be) => ({
      source: l,
      ok: !1,
      reason: Be,
      principal: 0,
      down: a,
      points: 0,
      cashToClose: a,
      rate: 0,
      payment: 0,
    });
  if (l.endgame) return v("Endgame. Not this deal.");
  if (s < l.minCredit) return v(`Wants credit around ${l.minCredit}.`);
  if (i < l.minRep) return v("They do not know you yet.");
  if ((l.needsW2 && o < 8e4, c < l.needsDoors))
    return v("Wants a track record.");
  let y = a * l.ltv + n * l.rehabLtc;
  const k = r * 0.75;
  (y > k && (y = k), (y = w(Math.max(0, y), 100)));
  const R = Math.max(0, w(a + n - y, 100)),
    T = w(y * l.points, 50),
    W = l.rate,
    L = H(y, W, l.termMonths, l.interestOnly);
  return {
    source: l,
    ok: !0,
    reason: l.blurb,
    principal: y,
    down: R,
    points: T,
    cashToClose: R + T,
    rate: W,
    payment: L,
  };
}
function te(t, a, n, r) {
  return ve.filter(
    (s) =>
      !s.endgame &&
      t >= s.minCredit &&
      a >= s.minRep &&
      (!s.needsW2 || n >= 8e4) &&
      r >= s.needsDoors,
  );
}
function Me(t, a, n, r) {
  const s = n.arv - n.ask - r;
  if (a === "kid" && t !== "wholesale")
    return {
      letter: "F",
      line: "You cannot fund a purchase yet. Wholesale the contract.",
    };
  if (t === "wholesale")
    return n.motivated
      ? {
          letter: "A",
          line: "A fee, not a renovation. Right tool when cash is thin.",
        }
      : {
          letter: "D",
          line: "This seller is not motivated. A wholesale fee will not fit.",
        };
  if (t === "wholetail")
    return r > n.arv * 0.08
      ? {
          letter: "C",
          line: "That scope is a flip, not a wholetail. Keep it cosmetic.",
        }
      : {
          letter: a === "agent" ? "A" : "B",
          line: "Light work, then the market. Do not rebuild the kitchen.",
        };
  if (t === "flip")
    return s < 4e4
      ? {
          letter: "C",
          line: "The spread is thin once holding and selling costs land.",
        }
      : {
          letter: a === "contractor" ? "A" : "B",
          line: "A real flip. The 70% rule is the guardrail.",
        };
  if (t === "hold") {
    const l = N(n.rent, n.ask, 1),
      v = Qe("conventional", n.ask, 0, n.arv, 740, 20, 2e5, 0);
    return l.noiMonth - v.payment < 0
      ? {
          letter: "C",
          line: "At about 7.2%, this rent does not cover the loan. You are betting on payoff and appreciation.",
        }
      : { letter: "B", line: "It cash-flows a little. Boring on purpose." };
  }
  const i = n.arv * 0.7,
    o = N(n.rent, n.arv, 1),
    c = H(i, 0.075, 360, !1);
  return xe(o.noiYear, c * 12) < 1.15
    ? {
        letter: "C",
        line: "A 75% refi probably fails the rent test. Buy cheaper or leave cash in.",
      }
    : {
        letter: "B",
        line: "BRRRR can return some cash here. Season it, then see what the rent will support.",
      };
}
function Xe(t) {
  const a = B(
      P.map(() => 1),
      t.scale,
      1,
    ),
    n = t.arv * 0.7 - a - t.ask * 0.86;
  return w(Math.max(5e3, Math.min(12e3, n * 0.45)), 500);
}
function se() {
  return P.map(
    (t) => (t.id === "paint" || t.id === "finish" || t.id === "demo", 0),
  );
}
function F() {
  return P.map(() => 1);
}
const Se = new URLSearchParams(location.search).get("debug") === "1",
  Ie = "flipville-save-v3";
let forceCallNote = !1;
function oe() {
  return {
    started: !1,
    sound: !1,
    screen: "title",
    characterId: "kid",
    studentDebt: !0,
    kidJob: !1,
    authorizedUser: !1,
    quitJob: !1,
    cash: 0,
    credit: 0,
    week: 1,
    actions: 0,
    rehabSkill: 0,
    dealSkill: 0,
    reputation: 0,
    deals: 0,
    doors: [],
    history: [],
    milestones: [],
    deal: null,
    hood: "rust",
    listingId: null,
    exit: null,
    scope: F(),
    preset: "med",
    notice: null,
    report: null,
    lead: !1,
    showWhy: !1,
    walked: !1,
    contingency: 0.1,
    taps: 0,
    brokeReason: "",
    taken: [],
    dismissedWin: !1,
    best: 0,
    worst: null,
    worstNote: "",
  };
}
const e = oe();
let G = !1;
function knownListing(t) {
  return typeof t == "string" && ke.some((a) => a.id === t);
}
function Ze(t) {
  if (!t || typeof t != "object") return !1;
  const a = t;
  if (
    a.started !== !0 ||
    !["doctor", "contractor", "agent", "kid"].includes(a.characterId) ||
    !Array.isArray(a.doors) ||
    !Array.isArray(a.history) ||
    !Array.isArray(a.milestones) ||
    !Number.isFinite(a.cash) ||
    !Number.isFinite(a.week) ||
    !Number.isFinite(a.credit)
  )
    return !1;
  if (a.deal != null) {
    if (
      typeof a.deal != "object" ||
      !knownListing(a.deal.listingId) ||
      !Number.isFinite(a.deal.offer) ||
      !Number.isFinite(a.deal.loan)
    )
      return !1;
  }
  for (const n of a.doors) {
    if (!n || typeof n != "object" || !knownListing(n.listingId)) return !1;
  }
  if (a.listingId != null && a.listingId !== "" && !knownListing(a.listingId))
    return !1;
  return !0;
}
function Ce() {
  G = !1;
  try {
    const t = localStorage.getItem(Ie);
    if (!t) return null;
    const a = JSON.parse(t);
    return Ze(a) ? a : ((G = !0), null);
  } catch {
    return ((G = !0), null);
  }
}
function et() {
  return G;
}
function tt() {
  return Ce() !== null;
}
function h() {
  if (e.started)
    try {
      localStorage.setItem(Ie, JSON.stringify(e));
    } catch {}
}
function x() {
  return ze(e.week);
}
function b() {
  return Ve(e.characterId);
}
function ie() {
  const t = b().actions;
  return e.characterId === "kid" && e.kidJob ? Math.max(4, t - 2) : t;
}
function Ae() {
  if (e.quitJob) return 0;
  const t = b();
  return e.characterId === "doctor"
    ? t.surplus - (e.studentDebt ? t.debtPayment : 0)
    : e.characterId === "kid"
      ? e.kidJob
        ? 900
        : 0
      : t.surplus;
}
function I() {
  const t = x();
  let a = 0;
  for (const n of e.doors) {
    const r = m(n.listingId),
      s = n.renovated ? r.arv * t.price : n.basis;
    a += s - n.loan;
  }
  if (e.deal && e.deal.loan > 0) {
    const n = m(e.deal.listingId),
      r = (e.deal.progress >= 1 ? n.arv : n.ask) * t.price;
    a += r - e.deal.loan;
  }
  return e.cash + a;
}
function X() {
  return e.actions <= 0
    ? ((e.notice = "No time left this week. Advance the week."), !1)
    : ((e.actions -= 1), !0);
}
function at() {
  const t = Ce();
  return t
    ? (Object.assign(e, oe(), t),
      (e.taken = Array.isArray(t.taken) ? t.taken : []),
      (e.dismissedWin = !!t.dismissedWin),
      (e.screen = t.screen === "hammer" ? "rehab" : t.screen),
      !0)
    : ((e.notice = "That save could not be read. A new game is the safe move."),
      (e.screen = "title"),
      !1);
}
function nt() {
  const t = e.sound;
  (Object.assign(e, oe()), (e.sound = t), (e.screen = "select"));
}
function rt() {
  const t = b();
  ((e.started = !0),
    (e.cash = t.cash),
    (e.credit = e.characterId === "kid" && e.authorizedUser ? 650 : t.credit),
    (e.week = 1),
    (e.actions = ie()),
    (e.rehabSkill = t.rehabSkill),
    (e.dealSkill = t.dealSkill),
    (e.reputation = t.reputation),
    (e.history = [I()]),
    (e.screen = "town"),
    (e.notice = t.hal),
    h());
}
function _(t) {
  return t === "rust" ||
    (t === "willow" && (e.cash >= 15e3 || e.deals >= 1)) ||
    (t === "maple" && (e.cash >= 6e4 || e.deals >= 2)) ||
    (t === "lakeside" && (e.cash >= 12e4 || e.deals >= 4)) ||
    (t === "crown" && (e.cash >= 25e4 || I() >= 4e5))
    ? null
    : `Locked. Unlocks with ${t === "willow" ? "$15k cash or 1 closed deal" : t === "maple" ? "$60k cash or 2 closed deals" : t === "lakeside" ? "$120k cash or 4 closed deals" : "$250k cash or $400k net worth"}.`;
}
function U(t) {
  return e.taken.includes(t) || e.doors.some((a) => a.listingId === t);
}
function st(t) {
  const a = _(t);
  if (a) {
    ((e.notice = a), h());
    return;
  }
  ((e.listingId = null),
    (e.hood = t),
    (e.screen = "hood"),
    (e.notice = null),
    h());
}
function ot() {
  e.deal &&
    ((e.screen =
      e.deal.progress >= 1
        ? "sell"
        : e.deal.exit === "hold"
          ? "hold"
          : "rehab"),
    h());
}
function Re(t) {
  if (e.deal && e.deal.listingId !== t) {
    ((e.notice = "Finish your current flip first."), h());
    return;
  }
  if (U(t)) {
    ((e.notice = "That contract is already gone."), h());
    return;
  }
  const a = m(t),
    n = _(a.hood);
  if (n) {
    ((e.notice = n), h());
    return;
  }
  ((e.listingId = t),
    (e.exit = null),
    (e.walked = !1),
    (e.contingency = 0.1),
    (e.screen = "property"),
    (e.notice = null),
    h());
}
function it(t) {
  ((e.exit = t),
    (e.preset = t === "wholetail" || t === "hold" ? "light" : "med"),
    (e.scope = e.preset === "light" ? se() : F()));
}
function lt() {
  if (!(!e.listingId || !e.exit)) {
    if (e.deal) {
      ((e.notice = "Finish your current flip first."), h());
      return;
    }
    if (U(e.listingId)) {
      ((e.notice = "That contract is already gone."), h());
      return;
    }
    if (e.exit === "wholesale") {
      if (!X()) return;
      bt();
      return;
    }
    ((e.screen = "estimate"), h());
  }
}
function ct(t) {
  ((e.preset = t),
    (e.scope = t === "light" ? se() : t === "full" ? dt() : F()));
}
function dt() {
  return F().map(() => 2);
}
function ut() {
  if (!e.deal && e.screen === "estimate") {
    if (!X()) return;
    ((e.rehabSkill = Math.min(100, e.rehabSkill + 4)),
      (e.notice = "You walked it. The estimate tightened."));
  }
  ((e.walked = !0), h());
}
function ht(t) {
  e.contingency = t;
}
function pt() {
  !e.listingId || !e.exit || ((e.screen = "capital"), h());
}
function le(t) {
  const a = {
    need: 0,
    rate: 0,
    offer: 0,
    rehab: 0,
    principal: 0,
    points: 0,
    ok: !1,
    reason: "Pick a house first.",
    short: 0,
  };
  if (!e.listingId) return a;
  const n = m(e.listingId),
    r = x(),
    s = B(e.scope, n.scale, r.materials),
    i = j(s, b()) * (1 + e.contingency),
    o =
      e.preset === "full"
        ? n.ask * r.price
        : Math.min(n.ask * r.price, re(n.arv * r.price, i)),
    c = ne(t),
    p = t === "conventional" || t === "dscr" ? r.rate30 : c.rate;
  if (t === "cash" || c.ltv <= 0) {
    const W = Math.round(o + K(o) + i),
      L = Math.max(0, W - e.cash);
    return {
      need: W,
      rate: p,
      offer: o,
      rehab: i,
      principal: 0,
      points: 0,
      ok: L === 0,
      reason: L ? `Need ${L} more cash to close.` : "Savings",
      short: L,
    };
  }
  let l = o * c.ltv + i * c.rehabLtc;
  const v = n.arv * r.price * 0.75;
  (l > v && (l = v), (l = Math.round(l)));
  const y = Math.max(0, o + i - l),
    k = Math.round(l * c.points),
    R = Math.round(y + k + K(o)),
    T = Math.max(0, R - e.cash);
  return {
    need: R,
    rate: p,
    offer: o,
    rehab: i,
    principal: l,
    points: k,
    ok: T === 0,
    reason: T ? `Need ${T} more cash to close.` : c.name,
    short: T,
  };
}
function Te(t) {
  if (!e.listingId || !e.exit) return;
  if (e.deal) {
    ((e.notice = "Finish your current flip first."), h());
    return;
  }
  const a = le(t);
  if (!a.ok) {
    ((e.notice = a.reason), h());
    return;
  }
  const n = m(e.listingId);
  if (((e.cash -= a.need), t === "cash" || a.principal <= 0))
    e.deal = he(n.id, e.exit, a.offer, a.rehab, 0, 0, 0, "cash");
  else {
    const r = ne(t),
      s = H(a.principal, a.rate, r.termMonths || 360, r.interestOnly);
    ((e.deal = he(n.id, e.exit, a.offer, a.rehab, a.principal, a.rate, s, t)),
      (e.deal.points = a.points));
  }
  if (
    (e.contingency < 0.1 &&
      ((e.deal.surprisePaid = n.surprise),
      (e.cash -= n.surprise),
      (e.notice = `${n.surpriseName}. No contingency, so it comes out of cash now.`)),
    e.exit === "hold" ? (e.screen = "hold") : (e.screen = "rehab"),
    e.cash < 0)
  )
    return Z("The surprise and the down payment emptied the account.");
  h();
}
function he(t, a, n, r, s, i, o, c) {
  return {
    listingId: t,
    exit: a,
    offer: n,
    rehabRetail: r,
    rehab: r,
    loan: s,
    rate: i,
    payment: o,
    fundingId: c,
    points: 0,
    progress: 0,
    walked: e.walked,
    contingency: e.contingency,
    surprisePaid: 0,
    seasonWeeks: 0,
    refi: 0,
  };
}
function ft() {
  return !e.deal || !X() ? !1 : ((e.screen = "hammer"), (e.taps = 0), h(), !0);
}
function mt() {
  return (
    (e.taps += 1),
    e.taps < 6
      ? "go"
      : (e.deal &&
          ((e.deal.progress = 1),
          (e.rehabSkill = Math.min(100, e.rehabSkill + 3)),
          (e.reputation = Math.min(100, e.reputation + 1))),
        (e.screen = "sell"),
        h(),
        "done")
  );
}
function D() {
  return e.taps;
}
function bt() {
  if (!e.listingId) return;
  const t = m(e.listingId);
  if (!t.motivated) {
    e.notice =
      "They are not motivated. A wholesale fee will not fit under the buyer’s number.";
    return;
  }
  if (U(t.id)) {
    e.notice = "That contract is already gone.";
    return;
  }
  const a = Xe(t);
  e.taken.push(t.id);
  const n = 500;
  ((e.cash -= n),
    (e.cash += n + a),
    (e.dealSkill = Math.min(100, e.dealSkill + 4)),
    (e.reputation = Math.min(100, e.reputation + 2)),
    (e.deals += 1));
  const r = a;
  (Ne(r, "Wholesale fee on a motivated seller."),
    (e.report = {
      title: `Assigned ${t.address}`,
      grade: "A",
      lessons: [
        `The assignment fee was ${a.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}. Leave the end buyer a margin or they retrade you.`,
        "You did not need a loan. That is the whole point while cash and credit are thin.",
      ],
      lines: [
        { label: "Assignment fee", value: a },
        { label: "Earnest, returned", value: 0 },
      ],
      profit: r,
    }),
    (e.screen = "report"),
    Y("first"),
    h());
}
function gt() {
  X() &&
    ((e.lead = !0),
    (e.dealSkill = Math.min(100, e.dealSkill + 2)),
    (e.notice = "A tired landlord on Cinder Lane will talk. Wholesale it."),
    h());
}
function yt() {
  if (!e.deal) return;
  const t = m(e.deal.listingId),
    a = x();
  let n = t.arv * a.price * (e.deal.progress >= 1 ? 1 : 0.78);
  const r = a.appraisalGap && e.deal.loan > 0;
  r && (n *= 0.9);
  const s = _e(n, b()),
    o =
      Math.max(3, Math.round(Je(e.scope) / 20)) *
      (1800 + (e.deal.loan * e.deal.rate) / 12),
    c = e.deal.loan,
    p =
      n -
      s.total -
      o -
      e.deal.offer -
      K(e.deal.offer) -
      e.deal.rehab -
      e.deal.surprisePaid -
      e.deal.points;
  e.cash += n - s.total - o - c;
  const l = [
    b().mls
      ? "You waived your side of the commission. The other side and escrow still got paid."
      : "Selling costs landed around the commission plus escrow. There is no transfer tax in this example.",
    r
      ? "The appraisal came in short. The buyer renegotiated about 10% off the contract."
      : e.deal.offer > re(t.arv, e.deal.rehab)
        ? "You paid over the 70% rule. That is where the spread went."
        : "The offer stayed inside the rule. That is why there was anything left.",
  ];
  ce(
    t,
    p,
    [
      { label: "Sale", value: n },
      { label: "Purchase", value: -e.deal.offer },
      { label: "Buyer closing", value: -K(e.deal.offer) },
      { label: "Rehab", value: -e.deal.rehab },
      { label: "Points", value: -e.deal.points },
      { label: "Holding", value: -o },
      { label: "Selling costs", value: -s.total },
    ],
    e.deal.exit === "wholetail" || p > 0 ? "B" : "D",
    l,
  );
}
function vt(t) {
  if (!e.deal) return;
  const a = m(e.deal.listingId),
    n = x(),
    r = N(a.rent * n.rent, e.deal.offer, n.insurance),
    s = a.rent * 0.08,
    i = r.noiMonth - e.deal.payment - s;
  e.doors.push({
    listingId: a.id,
    loan: e.deal.loan,
    rate: e.deal.rate,
    payment: e.deal.payment,
    basis: e.deal.offer,
    pm: t,
    fundingId: e.deal.fundingId,
    renovated: !1,
  });
  const o = i >= 0 ? "B" : "C";
  ce(
    a,
    0,
    [
      { label: "Rent", value: a.rent },
      { label: "NOI / month", value: Math.round(r.noiMonth) },
      { label: "Debt / month", value: -Math.round(e.deal.payment) },
      { label: "Management", value: -Math.round(s) },
      { label: "Cash flow / month", value: Math.round(i) },
    ],
    o,
    [
      i >= 0
        ? "It cash-flows a little. At this rate that is a win."
        : "At about 7.2%, the rent does not cover the loan. You are buying payoff and a roof, not a paycheck.",
      "The manager costs a slice of rent and gives you your weeks back.",
    ],
  );
}
function settleSeasonExit() {
  if (e.screen === "broke") {
    h();
    return;
  }
  if (!e.deal) e.screen = "town";
  h();
}
function Le() {
  if (!e.deal || e.deal.progress < 1) {
    e.notice = "Finish the rehab before a lender will appraise it.";
    h();
    return;
  }
  if (e.deal.seasonWeeks > 0 || e.deal.refi !== 0) {
    ((e.notice =
      e.deal.refi < 0
        ? "The rent will not carry a refinance. Cash stays in the deal."
        : "This door is already seasoned."),
      h());
    return;
  }
  for (let t = 0; t < 24; t += 1) {
    if (!e.deal) {
      settleSeasonExit();
      return;
    }
    if (We() === "broke") return;
    if (!e.deal) {
      settleSeasonExit();
      return;
    }
  }
  if (!e.deal) {
    settleSeasonExit();
    return;
  }
  ((e.deal.seasonWeeks = 24), kt());
}
function kt() {
  if (!e.deal || e.deal.progress < 1) {
    e.notice = "Finish the rehab before a lender will appraise it.";
    return;
  }
  const t = m(e.deal.listingId),
    a = x(),
    n = t.arv * a.price,
    r = N(t.rent * a.rent, n, a.insurance),
    s = Math.min(0.084, Math.max(0.0675, a.rate30 + 0.003)),
    i = r.noiMonth / 1.2,
    o = s / 12,
    c = i <= 0 ? 0 : (i * (1 - Math.pow(1 + o, -360))) / o,
    p = n * 0.7,
    l = Math.round(Math.min(c, p)),
    v = xe(r.noiYear, H(l, s, 360, !1) * 12);
  if (v < 1.15 || l + 2e3 < e.deal.loan) {
    ((e.deal.refi = -1),
      (e.notice = `DSCR ${v.toFixed(2)}. The rent will not carry that refi, so the button stays off. Cash stays in the deal.`),
      h());
    return;
  }
  const y = Math.round(l * 0.01),
    k = l - e.deal.loan - y;
  e.cash += k;
  const R = H(l, s, 360, !1);
  (e.doors.push({
    listingId: t.id,
    loan: l,
    rate: s,
    payment: R,
    basis: e.deal.offer + e.deal.rehab,
    pm: !1,
    fundingId: "dscr",
    renovated: !0,
  }),
    ce(
      t,
      k,
      [
        { label: "New loan", value: l },
        { label: "Paid off hard money", value: -e.deal.loan },
        { label: "Refi cost", value: -y },
        { label: "Cash out", value: k },
      ],
      k > 0 ? "B" : "C",
      [
        k > 0
          ? "The refi cleared the short loan and handed a little cash back. Some of your money is still in the walls."
          : "It refinanced, but the rent cap means cash stayed in the deal. That is normal at this rate.",
        `DSCR landed at ${v.toFixed(2)}. They wanted about 1.20.`,
      ],
    ));
}
function ce(t, a, n, r, s) {
  (!e.taken.includes(t.id) &&
    !e.doors.some((o) => o.listingId === t.id) &&
    e.taken.push(t.id),
    (e.deal = null),
    (e.deals += 1),
    (e.dealSkill = Math.min(100, e.dealSkill + 3)),
    (e.reputation = Math.min(100, e.reputation + 2)));
  const i = a > 0 ? (r === "A" ? 12 : 6) : -10;
  if (
    ((e.credit =
      e.credit <= 0
        ? a > 0
          ? 640
          : 0
        : Math.max(500, Math.min(850, e.credit + i))),
    Ne(a, s[0] ?? ""),
    (e.report = {
      title: t.address,
      grade: r,
      lessons: s,
      lines: n,
      profit: a,
    }),
    (e.screen = "report"),
    Y("first"),
    I() >= 1e5 && Y("hundred"),
    e.doors.length >= 10 && Y("doors"),
    I() >= 1e6 && Y("million"),
    e.cash < 0)
  )
    return Z("The sale did not cover the loan.");
  h();
}
function $t() {
  ((e.report = null),
    e.cash < 0
      ? ((e.screen = "broke"),
        (e.brokeReason =
          e.brokeReason || "Nothing left that covers the next bill."))
      : !e.dismissedWin && I() >= 1e6
        ? (e.screen = "win")
        : (e.screen = "town"),
    h());
}
function wt() {
  ((e.dismissedWin = !0), (e.screen = "town"), h());
}
function We() {
  ((e.week += 1), (e.actions = ie()), e.week % 4 === 0 && (e.cash += Ae()));
  const t = x();
  for (const a of e.doors) {
    const n = m(a.listingId),
      r = N(n.rent * t.rent, a.basis, t.insurance),
      s = a.pm ? n.rent * 0.08 : 0;
    e.cash += (r.noiMonth - a.payment - s) / 4;
  }
  if (e.deal && e.deal.loan > 0 && (forceCallNote || t.cold || t.crash)) {
    const a = m(e.deal.listingId),
      n = (e.deal.progress >= 1 ? a.arv : a.ask) * t.price;
    if (forceCallNote || e.deal.loan > n * 0.92) {
      const r = n * 0.9;
      ((e.cash += r - e.deal.loan),
        (e.deal = null),
        (e.notice = `${t.name}. The lender marked the house and called the note.`),
        forceCallNote && (forceCallNote = !1),
        e.screen !== "broke" &&
          ["rehab", "sell", "hold", "hammer"].includes(e.screen) &&
          (e.screen = "town"));
    }
  }
  return e.cash < 0 ? (Z("The bills outran the cash."), "broke") : "ok";
}
function de() {
  We() !== "broke" &&
    (e.history.push(Math.round(I())),
    e.history.length > 48 && e.history.shift(),
    !e.dismissedWin && I() >= 1e6 && (e.screen = "win"),
    h());
}
function Z(t) {
  ((e.brokeReason = t), (e.screen = "broke"), (e.deal = null), h());
}
function Ne(t, a) {
  (t > e.best && (e.best = t),
    (e.worst === null || t < e.worst) && ((e.worst = t), (e.worstNote = a)));
}
function Y(t) {
  e.milestones.includes(t) || e.milestones.push(t);
}
function xt() {
  ((e.sound = !e.sound), h());
}
function Mt() {
  ((e.cash += 5e4), h());
}
function St() {
  ((e.reputation = 80),
    (e.rehabSkill = 90),
    (e.dealSkill = 90),
    (e.credit = Math.max(e.credit, 760)),
    h());
}
function It() {
  ((e.week = 6), de());
}
function Ct() {
  ((e.cash = -1), Z("Debug: the account was zeroed."));
}
function At() {
  return e.listingId ? m(e.listingId) : null;
}
function Rt() {
  const t = At();
  if (!t || !e.exit) return null;
  const a = B(e.scope, t.scale, 1);
  return Me(e.exit, e.characterId, t, j(a, b()));
}
let E = null;
function Tt() {
  if (!e.sound) return null;
  const t = window.AudioContext || window.webkitAudioContext;
  return t
    ? (E || (E = new t()), E.state === "suspended" && E.resume(), E)
    : null;
}
function M(t) {
  try {
    const a = Tt();
    if (!a) return;
    const n = a.currentTime,
      r =
        t === "hit"
          ? [
              [70, 0.07, "square", 0.06],
              [160, 0.05, "triangle", 0.04],
            ]
          : t === "buy"
            ? [
                [520, 0.07, "triangle", 0.05],
                [780, 0.1, "triangle", 0.04],
              ]
            : t === "sell"
              ? [
                  [523, 0.09, "triangle", 0.05],
                  [659, 0.11, "triangle", 0.045],
                  [784, 0.14, "triangle", 0.04],
                ]
              : t === "win"
                ? [
                    [523, 0.1, "triangle", 0.05],
                    [659, 0.1, "triangle", 0.045],
                    [784, 0.12, "triangle", 0.045],
                    [1046, 0.2, "triangle", 0.04],
                  ]
                : t === "bad"
                  ? [[120, 0.16, "sawtooth", 0.035]]
                  : [[640, 0.04, "square", 0.03]];
    for (const [s, i, o, c] of r) {
      const p = a.createOscillator(),
        l = a.createGain();
      ((p.type = o),
        (p.frequency.value = s),
        l.gain.setValueAtTime(c, n),
        l.gain.exponentialRampToValueAtTime(0.001, n + i),
        p.connect(l),
        l.connect(a.destination),
        p.start(n),
        p.stop(n + i + 0.02));
    }
  } catch {}
}
function u(t) {
  return t.replace(
    /[&<>"']/g,
    (a) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        a
      ] ?? a,
  );
}
function ue() {
  const t = (a, n) =>
    `<button type="button" class="style-btn ${ge() === a ? "on" : ""}" data-action="style" data-style="${a}" data-testid="style-${a}">${n}</button>`;
  return `<div class="style-pill" data-testid="style-switch">${t("cozy", "Cozy")}${t("iso", "Isometric")}</div>`;
}
function Lt() {
  return `<header class="hud">
    <div class="stat cash" data-testid="hud-cash" data-cash="${Math.round(e.cash)}">${$("cash")} <span class="num">${f(e.cash)}</span></div>
    <div class="stat">${$("credit")} ${e.credit || "—"}</div>
    <div class="stat">${$("rep")} ${e.reputation}</div>
    <div class="stat" data-testid="hud-actions">${$("time")} ${e.actions}/${ie()}</div>
    <div class="stat">Wk ${e.week}</div>
    <button class="stat sound" data-action="sound" data-testid="sound-toggle">${e.sound ? "Snd" : "Mute"}</button>
    ${ue()}
  </header>`;
}
function Wt() {
  if (["title", "select", "broke", "hammer"].includes(e.screen)) return "";
  const t = (a, n, r) =>
    `<button type="button" class="${e.screen === a ? "on" : ""}" data-action="nav" data-screen="${a}" data-testid="nav-${a}">${$(n)}<span>${r}</span></button>`;
  return `<nav class="nav">${t("town", "town", "Town")}${t("portfolio", "door", "Doors")}${t("lenders", "bank", "Lenders")}${t("learn", "book", "Learn")}</nav>`;
}
function A(t, a, n) {
  return `<header class="screen-head tone-${t}"><p>${u(a)}</p><h1>${u(n)}</h1></header>`;
}
function C(t, a, n = "hal-line") {
  return `<div class="hal-row">${Q(t, 1)}<p class="bubble" data-testid="${n}">${u(a)}</p></div>`;
}
function z(t, a, n) {
  return `<div class="chip"><span class="chip-ico">${$(t)}</span><span class="lbl">${u(a)}</span><i><b style="width:${Math.max(8, Math.min(100, n))}%"></b></i></div>`;
}
function Nt() {
  return Se
    ? `<div class="debug">
    <button type="button" data-action="debug-cash" data-testid="debug-cash">+$50k</button>
    <button type="button" data-action="debug-skill" data-testid="debug-skill">Skills</button>
    <button type="button" data-action="debug-dip" data-testid="debug-dip">Cold snap</button>
    <button type="button" data-action="debug-broke" data-testid="debug-broke">Broke</button>
  </div>`
    : "";
}
function Dt() {
  const t = tt(),
    a = et();
  return `<main class="title" data-testid="title-screen" style="background-image:url('assets/${ge()}/backdrop-sky.png')">
    <p class="version" data-testid="version">v5.1</p>
    ${ue()}
    ${a ? '<p class="notice" data-testid="save-notice">That save could not be read. A new game is the safe move.</p>' : ""}
    ${t ? '<button class="btn good" data-action="continue" data-testid="continue">Continue</button>' : ""}
    <h1 class="logo">Flipville</h1>
    <p class="tag">A Phoenix career, one deal at a time.</p>
    <div class="title-hal">${Q("happy", 2)}</div>
    <button class="btn primary" data-action="new-game" data-testid="new-game">New game</button>
    <p class="disclaimer" data-testid="disclaimer">Numbers are simplified examples for learning, not financial advice.</p>
  </main>`;
}
function Bt() {
  const t = ye
      .map(
        (
          n,
        ) => `<button type="button" class="life ${e.characterId === n.id ? "on" : ""}" data-action="pick" data-id="${n.id}" data-testid="character-${n.id}">
      <div class="life-art">${qe(n.id)}</div>
      <h2>${u(n.name)}</h2>
      <p class="role">${u(n.role)}</p>
      <p>${u(n.blurb)}</p>
      <div class="chips">
        ${z("cash", f(n.cash), Math.min(100, n.cash / 1200))}
        ${z("credit", n.credit ? String(n.credit) : "No score", n.credit / 8.5)}
        ${z("time", `${n.actions}/wk`, n.actions * 12)}
        ${z("hammer", `Rehab ${n.rehabSkill}`, n.rehabSkill)}
      </div>
    </button>`,
      )
      .join(""),
    a =
      e.characterId === "doctor"
        ? `<label class="card"><input type="checkbox" data-action="debt" ${e.studentDebt ? "checked" : ""} data-testid="toggle-debt"/> Carry about $250k of student loans</label>`
        : e.characterId === "kid"
          ? `<label class="card"><input type="checkbox" data-action="job" ${e.kidJob ? "checked" : ""} data-testid="toggle-job"/> Side job, $15.15 an hour</label>
           <label class="card"><input type="checkbox" data-action="au" ${e.authorizedUser ? "checked" : ""} data-testid="toggle-au"/> Authorized user on a card</label>`
          : "";
  return `<main class="screen" data-testid="select-screen">
    ${A("sunset", "Phoenix", "Pick a life")}
    ${ue()}
    <div class="carousel-wrap">
      <button type="button" class="nudge" data-action="nudge" data-dir="prev" aria-label="Previous life">‹</button>
      <div class="carousel">${t}</div>
      <button type="button" class="nudge" data-action="nudge" data-dir="next" aria-label="Next life">›</button>
    </div>
    <div class="scroller tight">
      ${a}
      ${C("think", b().hal)}
      <p class="fine">${$("cash")} About ${f(Ae())} a month. ${$("time")} ${b().actions} moves a week.</p>
    </div>
    <div class="footer"><button class="btn primary" data-action="begin" data-testid="start-career">Start in Phoenix</button></div>
  </main>`;
}
const ee = [
    "cinder",
    "rail",
    "cattail",
    "bend",
    "birch",
    "redbud",
    "pier",
    "cove",
    "estate",
    "regent",
  ],
  Ft = [
    { id: "rust", at: 0, price: "$112k", steep: !1 },
    { id: "willow", at: 2, price: "$168k", steep: !1 },
    { id: "maple", at: 4, price: "$295k", steep: !1 },
    { id: "lakeside", at: 6, price: "$430k", steep: !0 },
    { id: "crown", at: 8, price: "$820k", steep: !0 },
  ];
let J = null;
function pe(t) {
  const a = t % 2,
    n = Math.floor(t / 2),
    r = a === 0 ? 4 : 206,
    s = 64 + n * 156,
    i = 36 + n * 230;
  return `--px:${r}px;--py:${s}px;--dx:${i}px;--dy:${a === 0 ? 4 : 146}px;--z:${a === 0 ? 2 : 6}`;
}
function ae() {
  const t = x(),
    a = Ft.map((o) => {
      const c = $e(o.id),
        p = _(o.id);
      return `<button type="button" class="sign ${p ? "dim" : ""}" style="${pe(o.at)}" data-action="hood" data-id="${o.id}" data-testid="hood-${o.id}">
      ${p ? g("prop-lock-badge", 1, "lock") : ""}
      <b>${u(c.name)}</b>
      <em>${p ? u(p.replace("Locked. ", "")) : o.price}</em>
    </button>`;
    }).join(""),
    n = ee.map((o, c) => ({ id: o, i: c })).filter((o) => o.i % 2 === 0),
    r = ee.map((o, c) => ({ id: o, i: c })).filter((o) => o.i % 2 === 1),
    s = (o) => o.map((c) => i[c.i]).join(""),
    i = ee.map((o, c) => {
      const p = m(o),
        l = e.doors.some((L) => L.listingId === o),
        v = e.deal?.listingId === o,
        y = v ? (e.deal?.progress ?? 0) : l ? 1 : 0,
        k = v && y < 1,
        R = !l && !v && !U(o),
        T = !!(e.deal && e.deal.listingId !== o) || U(o) || !!_(p.hood),
        W = `$${Math.round(p.ask / 1e3)}k`;
      return `<button type="button" class="lot ${c % 2 ? "near" : "far"}" style="${pe(c)}" data-action="open" data-id="${o}" data-testid="lot-${o}" ${T ? "disabled" : ""}>
      ${S(p.tier, k ? Math.max(y, 0.4) : y, 1, l)}
      ${R ? `<span class="sale-board">${g("prop-for-sale-sign", 2, "board")}<b class="sale-tag">FOR SALE<br>${W}</b></span>` : ""}
      ${k ? g("prop-worker", 1, "marker worker") + g("prop-dumpster", 1, "marker dump") : ""}
      ${l ? '<i class="flag" aria-hidden="true"></i>' : ""}
      ${J === o || e.taken.includes(o) ? `<span class="sale-board sold">${g("prop-sold-sign", 2, "board")}<b class="sale-tag">SOLD</b></span>` : ""}
      <span class="lot-name">${u(p.address.split(" ").slice(-2).join(" "))}</span>
    </button>`;
    });
  return `<main class="screen town-screen" data-testid="town-screen">
    <div class="meter" data-testid="market-name">${u(t.name)} · ${t.dom} DOM · ${(t.rate30 * 100).toFixed(1)}% · ${f(I())}</div>
    ${e.deal ? '<p class="notice" data-testid="busy-note">Finish your current flip first.</p><button class="btn" data-action="resume" data-testid="resume-deal">Back to the job</button>' : ""}
    ${e.notice ? `<p class="notice">${u(e.notice)}</p>` : ""}
    ${e.lead ? `<button class="lead" data-action="open" data-id="cinder" data-testid="lead-cinder">${$("home")} Lead · 12 Cinder Ln</button>` : ""}
    <div class="town-scroll">
      <div class="sky-frame">${g("backdrop-sky", 2, "sky", "Camelback sunset")}</div>
      <div class="street">
        <div class="ground" style="background-image:url('assets/px/tile-ground.png')"></div>
        ${g("prop-palm", 1, "prop decor a")}
        ${g("prop-saguaro", 1, "prop decor b")}
        ${s(n)}
        <div class="road" style="background-image:url('assets/px/tile-road.png')"></div>
        ${g("prop-car", 1, "car a")}
        ${g("prop-car", 1, "car b")}
        ${s(r)}
        ${a}
      </div>
    </div>
    <div class="footer">
      <button class="btn" data-action="work" data-testid="work-block">${$("hammer")} Work the block</button>
      <button class="btn primary" data-action="week" data-testid="next-week">${$("time")} Next week</button>
    </div>
  </main>`;
}
function Pt() {
  const t = $e(e.hood),
    a = ke
      .filter((n) => n.hood === t.id)
      .map(
        (
          n,
        ) => `<button type="button" class="house-card" data-action="open" data-id="${n.id}" data-testid="house-${n.id}">
        ${S(n.tier, 0, 2)}
        <h2>${u(n.address)}</h2>
        <p>Ask ${f(n.ask)} · rent ${f(n.rent)}/mo</p>
        <p class="fine">${u(n.story)}</p>
      </button>`,
      )
      .join("");
  return `<main class="screen" data-testid="hood-screen">
    ${A("sand", t.tier, t.name)}
    <div class="scroller">
    <button class="btn tiny" data-action="nav" data-screen="town">${$("town")} Town</button>
    <p class="fine">${u(t.blurb)}</p>
    ${a}
  </div></main>`;
}
function Et() {
  const t = m(e.listingId || "cinder"),
    a = x(),
    n = j(B(F(), t.scale, a.materials), b()),
    r = re(t.arv * a.price, n),
    s = je
      .map((i) => {
        const o =
            i.id === "wholesale"
              ? 0
              : j(
                  B(
                    i.id === "wholetail" || i.id === "hold" ? se() : F(),
                    t.scale,
                    a.materials,
                  ),
                  b(),
                ),
          c = Me(i.id, e.characterId, t, o);
        return `<button type="button" class="choice ${e.exit === i.id ? "on" : ""}" data-action="exit" data-id="${i.id}" data-testid="exit-${i.id}">
      <h2>${$("home")} ${u(i.name)} <em class="grade-pip">${c.letter}</em></h2><p>${u(c.line)}</p></button>`;
      })
      .join("");
  return `<main class="screen" data-testid="property-screen">
    ${A("sand", "As-is", t.address)}
    <div class="scroller" data-testid="before-after">
    <div class="hero">${S(t.tier, 0, 2)}</div>
    <div class="row"><span>Asking</span><b>${f(t.ask)}</b></div>
    <div class="row"><span>ARV example</span><b data-testid="arv">${f(t.arv)}</b></div>
    <div class="rule" data-testid="rule-mao">70% rule about ${f(r)} after a medium rehab.</div>
    ${s}
    ${C("think", Rt()?.line || b().hal)}
    <button class="btn" data-action="why" data-testid="why">Why?</button>
    ${e.showWhy ? '<p class="why">MAO is 70% of ARV minus repairs. Buyer closing in this example is about 4%. Sellers pay commission, and there is no Arizona transfer tax.</p>' : ""}
  </div>
  <div class="footer"><button class="btn primary" data-action="confirm-exit" data-testid="confirm-exit">Choose this exit</button></div>
  </main>`;
}
function Ot() {
  const t = m(e.listingId || "rail"),
    a = x(),
    n = B(e.scope, t.scale, a.materials),
    r = j(n, b()),
    s = Ke(r, b(), e.walked, e.rehabSkill),
    i = P.map((o, c) => {
      const p = e.scope[c] ?? 1,
        l = we(o, p, t.scale, a.materials);
      return `<div class="row"><span>${u(o.name)}</span><b>${f(b().rehabDiscount ? l * (1 - b().rehabDiscount) : l)}</b></div>`;
    }).join("");
  return `<main class="screen" data-testid="estimate-screen">
    ${A("tools", t.address, "Rehab estimate")}
    <div class="scroller">
    <p class="fine">${b().rehabDiscount ? "Your number is about 70% of a retail bid. Materials are still in there." : "This is a retail bid. A contractor would be closer to cost."}</p>
    <div class="split">
      <button class="btn tiny ${e.preset === "light" ? "on" : ""}" data-action="preset" data-preset="light" data-testid="scope-light">Light</button>
      <button class="btn tiny ${e.preset === "med" ? "on" : ""}" data-action="preset" data-preset="med" data-testid="scope-med">Medium</button>
      <button class="btn tiny ${e.preset === "full" ? "on" : ""}" data-action="preset" data-preset="full" data-testid="scope-full">Full</button>
    </div>
    ${i}
    <div class="rule" data-testid="estimate-total">You see about ${f(s)} before contingency.</div>
    <button class="btn" data-action="walk" data-testid="walk">Walk the house</button>
    <div class="split">
      <button class="btn tiny" data-action="contingency" data-n="0" data-testid="contingency-0">No pad</button>
      <button class="btn tiny" data-action="contingency" data-n="0.1" data-testid="contingency-10">10%</button>
      <button class="btn tiny" data-action="contingency" data-n="0.15" data-testid="contingency-15">15%</button>
    </div>
    ${C("think", "Cosmetic is roughly $35–$50 a foot in this example. A gut is $90–$150, before contingency.")}
  </div>
  <div class="footer"><button class="btn primary" data-action="lock" data-testid="lock-estimate">Lock scope</button></div>
  </main>`;
}
function Yt() {
  const t = x(),
    a = te(e.credit, e.reputation, e.quitJob ? 0 : b().w2, e.doors.length)
      .map((n) => {
        const r = le(n.id);
        return `<button class="choice" data-action="fund" data-id="${n.id}" data-testid="lender-${n.id}" data-need="${r.need}" data-rate="${r.rate}" ${r.ok ? "" : "disabled"}>
        <h2>${u(n.name)}</h2>
        <p>${r.ok ? `${f(r.need)} to close · ${(r.rate * 100).toFixed(2)}%` : u(r.reason)}</p>
      </button>`;
      })
      .join("");
  return `<main class="screen" data-testid="capital-screen">
    ${A("money", "Example rates", "How you pay")}
    <div class="scroller">
    <p class="fine">Example hard money is about 11% and 2 points. A 30-year loan here is about ${(t.rate30 * 100).toFixed(1)}%.</p>
    ${a}
    ${e.notice ? C("worry", e.notice) : C("think", "Savings, then expensive money, then people who trust you.")}
  </div></main>`;
}
function qt() {
  const t = m(e.deal?.listingId || "rail"),
    a = e.deal?.progress ?? 0;
  return `<main class="screen" data-testid="rehab-screen">
    ${A("tools", a >= 1 ? "Finished" : "In progress", t.address)}
    <div class="scroller">
    <div class="hero" data-testid="rehab-house">${S(t.tier, a >= 1 ? 1 : 0.5, 2)}</div>
    <p>Loan ${f(e.deal?.loan ?? 0)} · rehab budget ${f(e.deal?.rehab ?? 0)}</p>
    ${e.notice ? C("worry", e.notice) : C("hammer", "Tap the hammer. The house should show its whole roof and the lot.")}
    <button class="btn primary" data-action="hammer" data-testid="start-hammer">Swing the week</button>
    ${a >= 1 && e.deal?.exit === "brrrr" ? '<button class="btn good" data-action="refi" data-testid="season-refi">Season 6 months and refi</button>' : ""}
    ${a >= 1 && e.deal?.exit !== "brrrr" ? '<button class="btn good" data-action="sell" data-testid="go-sell">Take it to market</button>' : ""}
  </div></main>`;
}
function jt() {
  const t = m(e.deal?.listingId || "rail"),
    a = Math.min(1, D() / 6);
  return `<main class="screen" data-testid="hammer-screen">
    <div class="scroller">
      <div class="hero" data-testid="hammer-hero">${S(t.tier, Math.max(0.4, a), 2)}</div>
      <h1 data-testid="whack">${D() === 0 ? "Tap to swing" : D() >= 6 ? "Nailed it" : "Whack!"}</h1>
      <p data-testid="hammer-progress">${D()} / 6</p>
    </div>
    <div class="footer"><button class="btn primary" data-pointer="hammer" data-action="swing" data-testid="hammer-swing">Swing</button></div>
  </main>`;
}
function Ht() {
  const t = m(e.deal?.listingId || "rail"),
    a = (e.deal?.progress ?? 0) >= 1;
  return `<main class="screen" data-testid="sell-screen">
    ${A("sunset", "Comps", "Before and after")}
    <div class="scroller" data-testid="before-after">
    <p class="fine">Trashed</p>
    <div class="hero">${S(t.tier, 0, 2)}</div>
    <p class="fine">${a ? "Finished" : "Still in progress"}</p>
    <div class="hero">${S(t.tier, a ? 1 : 0.5, 2)}</div>
    <div class="rule">Example comps sit near ${f(t.arv)}. Metro median is about $445k. This one is ${u(t.tier)} tier.</div>
    ${e.deal?.exit === "brrrr" && e.deal.seasonWeeks === 0 && e.deal.refi === 0 ? '<button class="btn primary" data-action="refi" data-testid="season-refi">Season 6 months and refi</button>' : ""}
    ${e.deal?.exit === "brrrr" && (e.deal.seasonWeeks > 0 || e.deal.refi < 0) ? '<button class="btn" data-action="pm" data-testid="keep-rental">Keep it as a rental</button>' : ""}
    ${e.deal?.exit !== "brrrr" ? '<button class="btn primary" data-action="sell" data-testid="sell-now">Sell at the comp</button>' : ""}
    ${e.notice ? C("worry", e.notice) : ""}
  </div></main>`;
}
function Ut() {
  const t = m(e.deal?.listingId || "cattail"),
    a = N(t.rent, e.deal?.offer || t.ask, x().insurance);
  return `<main class="screen" data-testid="hold-screen"><div class="scroller">
    <h1>Rent it</h1>
    <div class="hero">${S(t.tier, 0.8, 2)}</div>
    <div class="row"><span>Rent</span><b>${f(t.rent)}/mo</b></div>
    <div class="row"><span>NOI sketch</span><b>${f(a.noiMonth)}/mo</b></div>
    <p class="fine">Vacancy in this example is about 7.6%. A manager takes another slice.</p>
    ${C("think", "At 7.2%, a lot of financed rentals do not cash-flow. Buying under the retail number is the whole trick.")}
    <button class="btn primary" data-action="pm" data-testid="hire-pm">Hire a manager and keep it</button>
  </div></main>`;
}
function Vt() {
  const t = e.report;
  if (!t) return ae();
  const a = t.lines
      .map(
        (r) =>
          `<div class="row"><span>${u(r.label)}</span><b>${f(r.value)}</b></div>`,
      )
      .join(""),
    n =
      t.profit < 0 || t.grade === "D" || t.grade === "F"
        ? "facepalm"
        : t.grade === "A"
          ? "proud"
          : "happy";
  return `<main class="screen coins" data-testid="report-screen"><div class="burst" aria-hidden="true">${g("prop-coin", 2, "coin")}${g("prop-coin", 2, "coin")}${g("prop-coin", 2, "coin")}${g("prop-coin", 2, "coin")}${g("prop-coin", 2, "coin")}</div><div class="scroller">
    <p class="grade ${t.grade}" data-testid="report-grade">${u(t.grade)}</p>
    <h1>${u(t.title)}</h1>
    ${a}
    <div class="rule" data-testid="spread" data-profit="${Math.round(t.profit)}">Result ${f(t.profit)}</div>
    ${C(n, t.lessons.join(" "), "hal-lesson")}
  </div>
  <div class="footer"><button class="btn primary" data-action="bank" data-testid="bank">Bank it</button></div>
  </main>`;
}
function zt() {
  const t = e.doors
      .map((n) => {
        const r = m(n.listingId),
          s = N(r.rent * x().rent, n.basis, x().insurance),
          i = n.pm ? r.rent * 0.08 : 0,
          o = s.noiMonth - n.payment - i;
        return `<article class="card door" data-testid="door-${n.listingId}">
        <div class="door-art">${S(r.tier, n.renovated ? 1 : 0.7, 2, !0)}</div>
        <h2>${u(r.address)}</h2>
        <p>${f(o)}/mo · loan ${f(n.loan)} · ${u(n.fundingId)}</p></article>`;
      })
      .join(""),
    a = e.history
      .map(
        (n, r) =>
          `${(r / Math.max(1, e.history.length - 1)) * 280 + 10},${90 - (n / Math.max(...e.history, 1)) * 70}`,
      )
      .join(" ");
  return `<main class="screen" data-testid="portfolio-screen">
    ${A("sky", `${e.doors.length} doors`, "Portfolio")}
    <div class="scroller">
    <p>Net worth ${f(I())} · ${e.doors.length} doors</p>
    <svg viewBox="0 0 300 100" aria-hidden="true"><polyline fill="none" stroke="#e07a3d" stroke-width="3" points="${a}"/></svg>
    ${t || "<p>No doors yet.</p>"}
  </div></main>`;
}
function Gt() {
  const t = te(e.credit, e.reputation, e.quitJob ? 0 : b().w2, e.doors.length)
      .concat([])
      .map(
        (n) =>
          `<article class="card"><h2>${u(n.name)}</h2><p>${u(n.blurb)}</p></article>`,
      )
      .join(""),
    a = ["private", "gap", "partner", "syndication"]
      .filter(
        (n) =>
          !te(e.credit, e.reputation, b().w2, e.doors.length).some(
            (r) => r.id === n,
          ),
      )
      .map(
        (n) =>
          `<article class="card"><h2>${u(n)}</h2><p class="fine">Locked. Reputation, doors, or a track record.</p></article>`,
      )
      .join("");
  return `<main class="screen" data-testid="lenders-screen">
    ${A("money", "Not a real program", "Capital")}
    <div class="scroller">
    <p class="fine">Example ladder. Not a real lender's program.</p>
    ${t}${a}
  </div></main>`;
}
function Jt() {
  const t = Ue.map(
    (a) =>
      `<article class="card"><h2>${u(a.term)}</h2><p>${u(a.text)}</p></article>`,
  ).join("");
  return `<main class="screen" data-testid="learn-screen">${A("sage", "Examples", "Learn")}<div class="scroller">${t}</div></main>`;
}
function Kt() {
  return `<main class="screen title win" data-testid="win-screen">
    ${Q("proud", 2)}
    <h1>One million.</h1>
    <p>Net worth ${f(I())}. The long road paid off.</p>
    <button class="btn primary" data-action="keep-playing" data-testid="keep-playing">Keep playing</button>
    <button class="btn" data-action="new-game" data-testid="win-restart">New game</button>
  </main>`;
}
function _t() {
  return `<main class="screen title" data-testid="broke-screen">
    ${Q("facepalm", 2)}
    <h1>Broke.</h1>
    <p data-testid="broke-reason">${u(e.brokeReason || e.worstNote || "The loan outlived the house.")}</p>
    <p>${e.deals} deals · best ${f(e.best)}</p>
    <button class="btn primary" data-action="new-game" data-testid="lose-restart">New game</button>
  </main>`;
}
function Qt() {
  if (
    !e.deal &&
    ["rehab", "hammer", "sell", "hold"].includes(e.screen)
  ) {
    e.screen = e.cash < 0 ? "broke" : "town";
  }
  switch (e.screen) {
    case "title":
      return Dt();
    case "select":
      return Bt();
    case "town":
      return ae();
    case "hood":
      return Pt();
    case "property":
      return Et();
    case "estimate":
      return Ot();
    case "capital":
      return Yt();
    case "rehab":
      return qt();
    case "hammer":
      return jt();
    case "sell":
      return Ht();
    case "hold":
      return Ut();
    case "report":
      return Vt();
    case "portfolio":
      return zt();
    case "lenders":
      return Gt();
    case "learn":
      return Jt();
    case "broke":
      return _t();
    case "win":
      return Kt();
    default:
      return ae();
  }
}
function d() {
  const t = document.getElementById("game");
  if (!t) return;
  const a = e.screen !== "title" && e.screen !== "select";
  ((t.innerHTML = `${a ? Lt() : ""}${Qt()}${Wt()}${Nt()}`),
    document
      .querySelector(".life.on")
      ?.scrollIntoView({ inline: "center", block: "nearest" }),
    Xt());
}
let O = 0;
function Xt() {
  const t = document.querySelector("[data-testid=hud-cash] .num");
  if (!t) return;
  const a = e.cash;
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    Math.abs(a - O) < 2 ||
    O === 0
  ) {
    ((t.textContent = f(a)), (O = a));
    return;
  }
  const r = O,
    s = performance.now(),
    i = (o) => {
      const c = Math.min(1, (o - s) / 420),
        p = r + (a - r) * c;
      ((t.textContent = f(p)), c < 1 ? requestAnimationFrame(i) : (O = a));
    };
  requestAnimationFrame(i);
}
let fe = 0;
function De(t) {
  const a = t.target;
  if (!(a instanceof Element) || !a.closest('[data-pointer="hammer"]')) return;
  t.preventDefault();
  const n = performance.now();
  if (n - fe < 40) return;
  fe = n;
  const r = mt();
  if ((M("hit"), r === "done")) {
    window.setTimeout(() => d(), 180);
    return;
  }
  const s = document.querySelector("[data-testid=hammer-progress]");
  s && (s.textContent = `${D()} / 6`);
  const i = document.querySelector("[data-testid=whack]");
  i && (i.textContent = "Whack!");
  const o = document.querySelector("[data-testid=hammer-hero]"),
    c = e.deal ? m(e.deal.listingId) : null;
  o && c && (o.innerHTML = S(c.tier, Math.max(0.4, D() / 6), 2));
}
function Zt(t) {
  const a = t.target;
  if (!(a instanceof Element)) return;
  const n = a.closest("[data-action]");
  if (!(n instanceof HTMLElement)) return;
  const r = n.dataset.action || "";
  if (r === "new-game") {
    (nt(), d());
    return;
  }
  if (r === "continue") {
    (at() && M("ui"), d());
    return;
  }
  if (r === "nudge") {
    const s = document.querySelector(".carousel");
    s &&
      s.scrollBy({
        left: n.dataset.dir === "next" ? 300 : -300,
        behavior: "smooth",
      });
    return;
  }
  if (r === "pick") {
    ((e.characterId = n.dataset.id || "kid"), d());
    return;
  }
  if (r === "begin") {
    (rt(), M("ui"), d());
    return;
  }
  if (r === "nav") {
    ((e.screen = n.dataset.screen || "town"), (e.notice = null), d());
    return;
  }
  if (r === "hood") {
    (st(n.dataset.id || "rust"), d());
    return;
  }
  if (r === "open") {
    (Re(n.dataset.id || "cinder"), d());
    return;
  }
  if (r === "exit") {
    (it(n.dataset.id || "flip"), d());
    return;
  }
  if (r === "confirm-exit") {
    const s = e.listingId,
      i = e.exit === "wholesale";
    (lt(), i && e.screen === "report" && s && (J = s), M("ui"), d());
    return;
  }
  if (r === "preset") {
    (ct(n.dataset.preset || "med"), d());
    return;
  }
  if (r === "walk") {
    (ut(), d());
    return;
  }
  if (r === "contingency") {
    (ht(Number(n.dataset.n || 0.1)), d());
    return;
  }
  if (r === "why") {
    ((e.showWhy = !e.showWhy), d());
    return;
  }
  if (r === "lock") {
    (pt(), d());
    return;
  }
  if (r === "fund") {
    (Te(n.dataset.id || "hard"),
      M(e.screen === "capital" ? "bad" : "buy"),
      d());
    return;
  }
  if (r === "hammer") {
    (ft() && M("ui"), d());
    return;
  }
  if (r === "sell") {
    const s = e.listingId;
    (yt(), e.screen === "report" && s && (J = s), M("sell"), d());
    return;
  }
  if (r === "refi") {
    (Le(), M(e.screen === "report" ? "win" : "bad"), d());
    return;
  }
  if (r === "pm") {
    (vt(!0), M("buy"), d());
    return;
  }
  if (r === "bank") {
    const s = e.report?.profit ?? 0;
    ($t(), M(s >= 0 ? "sell" : "bad"), d());
    return;
  }
  if (r === "week") {
    ((J = null), de(), d());
    return;
  }
  if (r === "work") {
    (gt(), M("ui"), d());
    return;
  }
  if (r === "style") {
    const s = n.dataset.style === "iso" ? "iso" : "cozy";
    (Oe(s), d());
    return;
  }
  if (r === "resume") {
    (ot(), d());
    return;
  }
  if (r === "keep-playing") {
    (wt(), d());
    return;
  }
  if (r === "swing") {
    De(t);
    return;
  }
  if (r === "sound") {
    (xt(), d());
    return;
  }
  if (Se && r === "debug-cash") {
    (Mt(), d());
    return;
  }
  if (Se && r === "debug-skill") {
    (St(), d());
    return;
  }
  if (Se && r === "debug-dip") {
    (It(), d());
    return;
  }
  if (Se && r === "debug-broke") {
    (Ct(), d());
    return;
  }
  h();
}
Ee();
Se &&
  Object.assign(window, {
    __flipville: {
      game: e,
      quoteClose: le,
      confirmCapital: Te,
      nextWeek: de,
      openListing: Re,
      seasonAndRefi: Le,
      draw: d,
      forceCallNote: () => {
        forceCallNote = !0;
      },
    },
  });
const V = document.getElementById("game");
if (!V) throw new Error("Missing game root");
V.addEventListener("click", Zt);
V.addEventListener("pointerdown", De);
V.addEventListener("change", (t) => {
  const a = t.target;
  if (!(a instanceof HTMLInputElement)) return;
  const n = a.dataset.action;
  (n === "debt" && (e.studentDebt = a.checked),
    n === "job" && (e.kidJob = a.checked),
    n === "au" && (e.authorizedUser = a.checked),
    h(),
    d());
});
V.addEventListener("contextmenu", (t) => t.preventDefault());
document.addEventListener(
  "touchmove",
  (t) => {
    const a = t.target;
    (a instanceof Element &&
      a.closest(".scroller, .map, .town-scroll, .carousel, .carousel-wrap")) ||
      t.preventDefault();
  },
  { passive: !1 },
);
d();
