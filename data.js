// Fictitious IPO sample data for the dashboard

window.IPO_DATA = [
  // Open IPOs
  {
    id: "aethervolt-mobility",
    name: "AetherVolt Mobility Ltd.",
    shortName: "AetherVolt",
    ticker: "AETHERVOLT",
    sector: "EV & Mobility",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Open",
    openDate: "2026-12-05",
    closeDate: "2026-12-09",
    allotmentDate: "2026-12-10",
    refundDate: "2026-12-11",
    creditDate: "2026-12-11",
    listingDate: "2026-12-14",
    priceBand: { min: 410, max: 432 },
    faceValue: 10,
    lotSize: 34,
    issueSizeCr: 1850,
    freshIssueCr: 1350,
    ofsCr: 500,
    gmp: 98,
    gmpUpdated: "07 Dec, 2:45 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 62 },
      { date: "Dec 03", gmp: 70 },
      { date: "Dec 04", gmp: 78 },
      { date: "Dec 05", gmp: 85 },
      { date: "Dec 06", gmp: 92 },
      { date: "Dec 07", gmp: 98 }
    ],
    subscription: { qib: 24.6, nii: 21.35, retail: 11.42, total: 18.42 },
    listingPrice: null,
    cmp: null,
    registrar: "Link Intime Services",
    leadManagers: ["Axis Capital", "Kotak Securities"],
    rating: "Subscribe",
    overview: "Manufactures liquid-cooled LFP battery packs and traction motors for electric two-wheelers and commercial fleets across India.",
    objects: [
      "Capex for 4.5 GWh battery pack assembly line in Hosur",
      "Thermal R&D lab and debt repayment",
      "General corporate purposes"
    ],
    financials: [
      { year: "FY24", revenue: 1120.4, pat: 68.2, eps: 8.4 },
      { year: "FY25", revenue: 1685.0, pat: 142.8, eps: 16.9 },
      { year: "FY26", revenue: 2340.6, pat: 248.5, eps: 27.4 }
    ],
    peRatio: 15.8
  },
  {
    id: "pranabio-therapeutics",
    name: "PranaBio Therapeutics Ltd.",
    shortName: "PranaBio",
    ticker: "PRANABIO",
    sector: "Pharma & Healthcare",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Open",
    openDate: "2026-12-06",
    closeDate: "2026-12-10",
    allotmentDate: "2026-12-11",
    refundDate: "2026-12-14",
    creditDate: "2026-12-14",
    listingDate: "2026-12-16",
    priceBand: { min: 560, max: 590 },
    faceValue: 5,
    lotSize: 25,
    issueSizeCr: 1120,
    freshIssueCr: 740,
    ofsCr: 380,
    gmp: 115,
    gmpUpdated: "07 Dec, 2:30 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 80 },
      { date: "Dec 03", gmp: 88 },
      { date: "Dec 04", gmp: 94 },
      { date: "Dec 05", gmp: 102 },
      { date: "Dec 06", gmp: 110 },
      { date: "Dec 07", gmp: 115 }
    ],
    subscription: { qib: 8.4, nii: 7.95, retail: 4.82, total: 6.85 },
    listingPrice: null,
    cmp: null,
    registrar: "KFin Registry",
    leadManagers: ["ICICI Securities", "SBI Capital"],
    rating: "Subscribe",
    overview: "Biologics and biosimilar manufacturer operating monoclonal antibody facilities in Hyderabad serving domestic and export markets.",
    objects: [
      "Commissioning new bioreactor block for oncology biosimilars",
      "Phase-III clinical trial funding",
      "General corporate purposes"
    ],
    financials: [
      { year: "FY24", revenue: 790.2, pat: 96.4, eps: 12.1 },
      { year: "FY25", revenue: 1015.8, pat: 148.0, eps: 18.4 },
      { year: "FY26", revenue: 1295.4, pat: 214.2, eps: 25.8 }
    ],
    peRatio: 22.9
  },
  {
    id: "kaveri-precision",
    name: "Kaveri Precision Castings Ltd.",
    shortName: "Kaveri Castings",
    ticker: "KAVERIPREC",
    sector: "Aerospace & Defence",
    segment: "SME",
    exchange: ["NSE Emerge"],
    status: "Open",
    openDate: "2026-12-04",
    closeDate: "2026-12-08",
    allotmentDate: "2026-12-09",
    refundDate: "2026-12-10",
    creditDate: "2026-12-10",
    listingDate: "2026-12-11",
    priceBand: { min: 142, max: 150 },
    faceValue: 10,
    lotSize: 1000,
    issueSizeCr: 68.4,
    freshIssueCr: 68.4,
    ofsCr: 0,
    gmp: 52,
    gmpUpdated: "07 Dec, 2:50 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 30 },
      { date: "Dec 03", gmp: 34 },
      { date: "Dec 04", gmp: 38 },
      { date: "Dec 05", gmp: 44 },
      { date: "Dec 06", gmp: 48 },
      { date: "Dec 07", gmp: 52 }
    ],
    subscription: { qib: 28.1, nii: 62.45, retail: 46.8, total: 44.1 },
    listingPrice: null,
    cmp: null,
    registrar: "Bigshare Services",
    leadManagers: ["Hem Securities"],
    rating: "Subscribe",
    overview: "Produces vacuum investment castings and 5-axis CNC machined alloy parts for aerospace actuators and defence turbines.",
    objects: [
      "Purchase of 5-axis CNC machines and vacuum furnace",
      "Working capital for defence order backlog"
    ],
    financials: [
      { year: "FY24", revenue: 84.5, pat: 8.9, eps: 4.8 },
      { year: "FY25", revenue: 118.0, pat: 14.5, eps: 7.7 },
      { year: "FY26", revenue: 162.4, pat: 23.1, eps: 11.9 }
    ],
    peRatio: 12.6
  },
  {
    id: "nimbuzz-cloudgrid",
    name: "Nimbuzz CloudGrid Ltd.",
    shortName: "Nimbuzz Cloud",
    ticker: "NIMBUZZCLD",
    sector: "SaaS & Cloud",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Open",
    openDate: "2026-12-07",
    closeDate: "2026-12-11",
    allotmentDate: "2026-12-14",
    refundDate: "2026-12-15",
    creditDate: "2026-12-15",
    listingDate: "2026-12-17",
    priceBand: { min: 285, max: 300 },
    faceValue: 2,
    lotSize: 50,
    issueSizeCr: 940,
    freshIssueCr: 340,
    ofsCr: 600,
    gmp: -8,
    gmpUpdated: "07 Dec, 2:15 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 12 },
      { date: "Dec 03", gmp: 8 },
      { date: "Dec 04", gmp: 4 },
      { date: "Dec 05", gmp: 0 },
      { date: "Dec 06", gmp: -5 },
      { date: "Dec 07", gmp: -8 }
    ],
    subscription: { qib: 1.45, nii: 1.92, retail: 2.84, total: 2.15 },
    listingPrice: null,
    cmp: null,
    registrar: "Link Intime Services",
    leadManagers: ["IIFL Capital", "JM Financial"],
    rating: "Neutral",
    overview: "Provides edge-compute orchestration, observability, and cloud cost-governance tools to enterprise BFSI and telecom teams.",
    objects: [
      "Expanding edge PoPs in Mumbai and Chennai",
      "Cloud security acquisitions & general corporate purposes"
    ],
    financials: [
      { year: "FY24", revenue: 390.0, pat: 12.4, eps: 1.8 },
      { year: "FY25", revenue: 512.5, pat: 31.0, eps: 4.1 },
      { year: "FY26", revenue: 645.2, pat: 51.8, eps: 6.4 }
    ],
    peRatio: 46.9
  },

  // Upcoming IPOs
  {
    id: "suryagrid-renewables",
    name: "SuryaGrid Renewables Ltd.",
    shortName: "SuryaGrid",
    ticker: "SURYAGRID",
    sector: "Renewable Energy",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Upcoming",
    openDate: "2026-12-12",
    closeDate: "2026-12-16",
    allotmentDate: "2026-12-17",
    refundDate: "2026-12-18",
    creditDate: "2026-12-18",
    listingDate: "2026-12-21",
    priceBand: { min: 640, max: 675 },
    faceValue: 10,
    lotSize: 22,
    issueSizeCr: 2400,
    freshIssueCr: 1900,
    ofsCr: 500,
    gmp: 165,
    gmpUpdated: "07 Dec, 2:40 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 120 },
      { date: "Dec 03", gmp: 132 },
      { date: "Dec 04", gmp: 140 },
      { date: "Dec 05", gmp: 148 },
      { date: "Dec 06", gmp: 158 },
      { date: "Dec 07", gmp: 165 }
    ],
    subscription: null,
    listingPrice: null,
    cmp: null,
    registrar: "KFin Registry",
    leadManagers: ["Kotak Securities", "Axis Capital"],
    rating: "Subscribe",
    overview: "Manufactures TOPCon solar modules, hybrid string inverters, and utility storage containers in Gujarat.",
    objects: [
      "Setting up 4 GW solar cell line in Mundra SEZ",
      "Working capital and general corporate purposes"
    ],
    financials: [
      { year: "FY24", revenue: 1840.0, pat: 148.0, eps: 16.2 },
      { year: "FY25", revenue: 2690.5, pat: 268.4, eps: 27.8 },
      { year: "FY26", revenue: 3580.2, pat: 412.6, eps: 39.5 }
    ],
    peRatio: 17.1
  },
  {
    id: "vedapay-financial",
    name: "VedaPay Financial Services Ltd.",
    shortName: "VedaPay",
    ticker: "VEDAPAY",
    sector: "Fintech",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Upcoming",
    openDate: "2026-12-15",
    closeDate: "2026-12-18",
    allotmentDate: "2026-12-21",
    refundDate: "2026-12-22",
    creditDate: "2026-12-22",
    listingDate: "2026-12-24",
    priceBand: { min: 318, max: 335 },
    faceValue: 2,
    lotSize: 44,
    issueSizeCr: 1580,
    freshIssueCr: 980,
    ofsCr: 600,
    gmp: 42,
    gmpUpdated: "07 Dec, 1:55 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 28 },
      { date: "Dec 03", gmp: 30 },
      { date: "Dec 04", gmp: 35 },
      { date: "Dec 05", gmp: 36 },
      { date: "Dec 06", gmp: 40 },
      { date: "Dec 07", gmp: 42 }
    ],
    subscription: null,
    listingPrice: null,
    cmp: null,
    registrar: "Link Intime Services",
    leadManagers: ["HDFC Bank", "ICICI Securities"],
    rating: "Subscribe",
    overview: "Operates a merchant POS and soundbox payments network across Tier-2/3 cities along with short-term MSME credit.",
    objects: [
      "Capital infusion into NBFC subsidiary for merchant lending",
      "Rollout of next-gen 5G UPI/NFC smart POS terminals"
    ],
    financials: [
      { year: "FY24", revenue: 940.5, pat: 82.0, eps: 7.9 },
      { year: "FY25", revenue: 1320.0, pat: 138.5, eps: 12.6 },
      { year: "FY26", revenue: 1795.4, pat: 205.0, eps: 17.8 }
    ],
    peRatio: 18.8
  },
  {
    id: "indusfab-semiconductors",
    name: "IndusFab Semiconductors Ltd.",
    shortName: "IndusFab",
    ticker: "INDUSFAB",
    sector: "Semiconductors",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Upcoming",
    openDate: "2026-12-18",
    closeDate: "2026-12-22",
    allotmentDate: "2026-12-23",
    refundDate: "2026-12-24",
    creditDate: "2026-12-24",
    listingDate: "2026-12-28",
    priceBand: { min: 720, max: 760 },
    faceValue: 10,
    lotSize: 19,
    issueSizeCr: 3250,
    freshIssueCr: 2800,
    ofsCr: 450,
    gmp: 240,
    gmpUpdated: "07 Dec, 2:55 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 180 },
      { date: "Dec 03", gmp: 195 },
      { date: "Dec 04", gmp: 210 },
      { date: "Dec 05", gmp: 220 },
      { date: "Dec 06", gmp: 232 },
      { date: "Dec 07", gmp: 240 }
    ],
    subscription: null,
    listingPrice: null,
    cmp: null,
    registrar: "KFin Registry",
    leadManagers: ["Kotak Securities", "Motilal Oswal"],
    rating: "Subscribe",
    overview: "Outsourced semiconductor assembly & test (OSAT) and power-module packaging specialist serving auto and telecom clients.",
    objects: [
      "Phase-II cleanroom expansion in Dholera",
      "Procurement of automated wire-bonders and wafer dicing lines"
    ],
    financials: [
      { year: "FY24", revenue: 610.0, pat: 62.5, eps: 9.8 },
      { year: "FY25", revenue: 985.0, pat: 134.0, eps: 19.4 },
      { year: "FY26", revenue: 1540.0, pat: 242.0, eps: 32.6 }
    ],
    peRatio: 23.3
  },
  {
    id: "narmada-agrotech",
    name: "Narmada AgroTech Systems Ltd.",
    shortName: "Narmada Agro",
    ticker: "NARMADAAGR",
    sector: "AgriTech",
    segment: "SME",
    exchange: ["BSE SME"],
    status: "Upcoming",
    openDate: "2026-12-14",
    closeDate: "2026-12-17",
    allotmentDate: "2026-12-18",
    refundDate: "2026-12-21",
    creditDate: "2026-12-21",
    listingDate: "2026-12-23",
    priceBand: { min: 108, max: 114 },
    faceValue: 10,
    lotSize: 1200,
    issueSizeCr: 54.2,
    freshIssueCr: 54.2,
    ofsCr: 0,
    gmp: 18,
    gmpUpdated: "07 Dec, 1:40 PM",
    gmpHistory: [
      { date: "Dec 02", gmp: 10 },
      { date: "Dec 03", gmp: 12 },
      { date: "Dec 04", gmp: 14 },
      { date: "Dec 05", gmp: 15 },
      { date: "Dec 06", gmp: 16 },
      { date: "Dec 07", gmp: 18 }
    ],
    subscription: null,
    listingPrice: null,
    cmp: null,
    registrar: "Skyline Financial",
    leadManagers: ["Shreni Shares"],
    rating: "Subscribe",
    overview: "Manufactures IoT-enabled micro-drip irrigation valves, soil moisture sensors, and precision piping.",
    objects: [
      "Extrusion line expansion at Indore plant",
      "Working capital for state irrigation projects"
    ],
    financials: [
      { year: "FY24", revenue: 72.4, pat: 6.2, eps: 4.1 },
      { year: "FY25", revenue: 96.8, pat: 10.1, eps: 6.5 },
      { year: "FY26", revenue: 128.5, pat: 15.2, eps: 9.4 }
    ],
    peRatio: 12.1
  },

  // Closed IPOs
  {
    id: "zenthos-logistics",
    name: "Zenthos Logistics & ColdChain Ltd.",
    shortName: "Zenthos ColdChain",
    ticker: "ZENTHOSLOG",
    sector: "Logistics",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Closed",
    openDate: "2026-12-01",
    closeDate: "2026-12-04",
    allotmentDate: "2026-12-07",
    refundDate: "2026-12-08",
    creditDate: "2026-12-08",
    listingDate: "2026-12-09",
    priceBand: { min: 365, max: 385 },
    faceValue: 10,
    lotSize: 38,
    issueSizeCr: 1320,
    freshIssueCr: 920,
    ofsCr: 400,
    gmp: 84,
    gmpUpdated: "07 Dec, 2:35 PM",
    gmpHistory: [
      { date: "Dec 01", gmp: 48 },
      { date: "Dec 02", gmp: 56 },
      { date: "Dec 03", gmp: 68 },
      { date: "Dec 04", gmp: 76 },
      { date: "Dec 05", gmp: 80 },
      { date: "Dec 07", gmp: 84 }
    ],
    subscription: { qib: 64.2, nii: 41.85, retail: 18.9, total: 36.74 },
    listingPrice: null,
    cmp: null,
    registrar: "KFin Registry",
    leadManagers: ["ICICI Securities", "Axis Capital"],
    rating: "Subscribe",
    overview: "Operates 28 automated cold-chain warehouses and 1,100 GPS-tracked reefer trucks for QSR, pharma, and perishable retail.",
    objects: [
      "4 new automated cold hubs in NCR, Bengaluru, Kolkata, and Surat",
      "Last-mile EV reefer fleet"
    ],
    financials: [
      { year: "FY24", revenue: 720.0, pat: 64.2, eps: 9.2 },
      { year: "FY25", revenue: 945.0, pat: 108.5, eps: 14.8 },
      { year: "FY26", revenue: 1210.0, pat: 158.0, eps: 20.6 }
    ],
    peRatio: 18.7
  },
  {
    id: "trident-robotics",
    name: "Trident Robotics & Automation Ltd.",
    shortName: "Trident Robotics",
    ticker: "TRIDENTROB",
    sector: "Industrial Automation",
    segment: "SME",
    exchange: ["NSE Emerge"],
    status: "Closed",
    openDate: "2026-12-02",
    closeDate: "2026-12-05",
    allotmentDate: "2026-12-08",
    refundDate: "2026-12-09",
    creditDate: "2026-12-09",
    listingDate: "2026-12-10",
    priceBand: { min: 185, max: 195 },
    faceValue: 10,
    lotSize: 600,
    issueSizeCr: 82.5,
    freshIssueCr: 82.5,
    ofsCr: 0,
    gmp: 95,
    gmpUpdated: "07 Dec, 2:52 PM",
    gmpHistory: [
      { date: "Dec 01", gmp: 55 },
      { date: "Dec 02", gmp: 64 },
      { date: "Dec 03", gmp: 72 },
      { date: "Dec 04", gmp: 80 },
      { date: "Dec 05", gmp: 88 },
      { date: "Dec 07", gmp: 95 }
    ],
    subscription: { qib: 58.9, nii: 142.3, retail: 86.4, total: 92.6 },
    listingPrice: null,
    cmp: null,
    registrar: "Maashitla Securities",
    leadManagers: ["GYR Capital"],
    rating: "Subscribe",
    overview: "Builds collaborative welding robots, vision-AI inspection cells, and AGVs for automotive and electronics plants.",
    objects: [
      "New assembly and vision-AI testing lab in Pune",
      "Working capital for export automation orders"
    ],
    financials: [
      { year: "FY24", revenue: 64.2, pat: 7.4, eps: 5.2 },
      { year: "FY25", revenue: 98.5, pat: 13.4, eps: 9.1 },
      { year: "FY26", revenue: 146.0, pat: 22.8, eps: 14.6 }
    ],
    peRatio: 13.4
  },
  {
    id: "urbannest-homeware",
    name: "UrbanNest Homeware Ltd.",
    shortName: "UrbanNest",
    ticker: "URBANNEST",
    sector: "Consumer Durables",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Closed",
    openDate: "2026-11-27",
    closeDate: "2026-12-01",
    allotmentDate: "2026-12-03",
    refundDate: "2026-12-04",
    creditDate: "2026-12-04",
    listingDate: "2026-12-08",
    priceBand: { min: 248, max: 260 },
    faceValue: 10,
    lotSize: 57,
    issueSizeCr: 640,
    freshIssueCr: 240,
    ofsCr: 400,
    gmp: -14,
    gmpUpdated: "07 Dec, 2:10 PM",
    gmpHistory: [
      { date: "Nov 29", gmp: 4 },
      { date: "Dec 01", gmp: -2 },
      { date: "Dec 03", gmp: -6 },
      { date: "Dec 04", gmp: -10 },
      { date: "Dec 06", gmp: -12 },
      { date: "Dec 07", gmp: -14 }
    ],
    subscription: { qib: 2.1, nii: 2.85, retail: 4.12, total: 3.12 },
    listingPrice: null,
    cmp: null,
    registrar: "Bigshare Services",
    leadManagers: ["Elara Capital"],
    rating: "Avoid",
    overview: "Retails flat-pack engineered wood furniture and modular kitchen organizers across 36 experience centers.",
    objects: [
      "Debt repayment and 12 new Tier-2 retail stores",
      "General corporate purposes"
    ],
    financials: [
      { year: "FY24", revenue: 410.0, pat: 11.2, eps: 2.4 },
      { year: "FY25", revenue: 452.0, pat: 14.5, eps: 3.1 },
      { year: "FY26", revenue: 486.0, pat: 18.9, eps: 3.9 }
    ],
    peRatio: 66.7
  },

  // Recently Listed IPOs
  {
    id: "banyantree-fintech",
    name: "BanyanTree FinTech Ltd.",
    shortName: "BanyanTree FinTech",
    ticker: "BANYANFIN",
    sector: "Fintech",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Listed",
    openDate: "2026-11-24",
    closeDate: "2026-11-27",
    allotmentDate: "2026-11-30",
    refundDate: "2026-12-01",
    creditDate: "2026-12-01",
    listingDate: "2026-12-03",
    priceBand: { min: 428, max: 450 },
    faceValue: 2,
    lotSize: 33,
    issueSizeCr: 1450,
    freshIssueCr: 1050,
    ofsCr: 400,
    gmp: 145,
    gmpUpdated: "03 Dec (Pre-list)",
    gmpHistory: [
      { date: "Nov 25", gmp: 95 },
      { date: "Nov 27", gmp: 115 },
      { date: "Nov 29", gmp: 128 },
      { date: "Dec 01", gmp: 136 },
      { date: "Dec 02", gmp: 145 }
    ],
    subscription: { qib: 112.4, nii: 68.9, retail: 26.5, total: 58.4 },
    listingPrice: 612,
    cmp: 638,
    registrar: "KFin Registry",
    leadManagers: ["Kotak Securities", "JM Financial"],
    rating: "Subscribe",
    overview: "Provides treasury APIs, automated GST reconciliation, and escrow rails for mid-market corporates and neobanks.",
    objects: [
      "Core banking switch redundancy & AI fraud scoring",
      "UAE and Singapore corridor expansion"
    ],
    financials: [
      { year: "FY24", revenue: 510.0, pat: 74.0, eps: 9.1 },
      { year: "FY25", revenue: 740.0, pat: 132.0, eps: 15.8 },
      { year: "FY26", revenue: 1020.0, pat: 210.5, eps: 23.8 }
    ],
    peRatio: 18.9
  },
  {
    id: "kinetix-meddevices",
    name: "Kinetix MedDevices Ltd.",
    shortName: "Kinetix Med",
    ticker: "KINETIXMED",
    sector: "Pharma & Healthcare",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Listed",
    openDate: "2026-11-19",
    closeDate: "2026-11-22",
    allotmentDate: "2026-11-25",
    refundDate: "2026-11-26",
    creditDate: "2026-11-26",
    listingDate: "2026-11-28",
    priceBand: { min: 590, max: 620 },
    faceValue: 10,
    lotSize: 24,
    issueSizeCr: 1080,
    freshIssueCr: 680,
    ofsCr: 400,
    gmp: 130,
    gmpUpdated: "28 Nov (Pre-list)",
    gmpHistory: [
      { date: "Nov 20", gmp: 88 },
      { date: "Nov 22", gmp: 104 },
      { date: "Nov 24", gmp: 118 },
      { date: "Nov 26", gmp: 124 },
      { date: "Nov 27", gmp: 130 }
    ],
    subscription: { qib: 46.8, nii: 31.2, retail: 16.4, total: 29.15 },
    listingPrice: 765,
    cmp: 742,
    registrar: "Link Intime Services",
    leadManagers: ["ICICI Securities", "Jefferies India"],
    rating: "Subscribe",
    overview: "Engineers surgical staplers, orthopedic implants, and point-of-care diagnostic analyzers for hospitals.",
    objects: [
      "Cleanroom expansion in Bengaluru",
      "Regulatory filings in EU & US"
    ],
    financials: [
      { year: "FY24", revenue: 620.0, pat: 78.5, eps: 13.8 },
      { year: "FY25", revenue: 810.0, pat: 116.0, eps: 19.6 },
      { year: "FY26", revenue: 1045.0, pat: 162.4, eps: 26.4 }
    ],
    peRatio: 23.5
  },
  {
    id: "sahyadri-hydrogen",
    name: "Sahyadri Green Hydrogen Ltd.",
    shortName: "Sahyadri H2",
    ticker: "SAHYADRIH2",
    sector: "Renewable Energy",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Listed",
    openDate: "2026-11-15",
    closeDate: "2026-11-18",
    allotmentDate: "2026-11-20",
    refundDate: "2026-11-21",
    creditDate: "2026-11-21",
    listingDate: "2026-11-24",
    priceBand: { min: 322, max: 340 },
    faceValue: 10,
    lotSize: 44,
    issueSizeCr: 1920,
    freshIssueCr: 1520,
    ofsCr: 400,
    gmp: 128,
    gmpUpdated: "24 Nov (Pre-list)",
    gmpHistory: [
      { date: "Nov 16", gmp: 85 },
      { date: "Nov 18", gmp: 102 },
      { date: "Nov 20", gmp: 112 },
      { date: "Nov 22", gmp: 122 },
      { date: "Nov 23", gmp: 128 }
    ],
    subscription: { qib: 128.5, nii: 84.2, retail: 31.1, total: 71.8 },
    listingPrice: 482,
    cmp: 515,
    registrar: "KFin Registry",
    leadManagers: ["SBI Capital", "Axis Capital"],
    rating: "Subscribe",
    overview: "Manufactures alkaline and PEM electrolyzer stacks for green ammonia and industrial decarbonization.",
    objects: [
      "2 GW electrolyzer stack factory in Nashik",
      "Catalyst localization R&D"
    ],
    financials: [
      { year: "FY24", revenue: 490.0, pat: 46.0, eps: 6.4 },
      { year: "FY25", revenue: 880.0, pat: 108.4, eps: 13.8 },
      { year: "FY26", revenue: 1410.0, pat: 198.0, eps: 22.9 }
    ],
    peRatio: 14.8
  },
  {
    id: "velox-freight",
    name: "Velox Freight Express Ltd.",
    shortName: "Velox Freight",
    ticker: "VELOXFRT",
    sector: "Logistics",
    segment: "Mainboard",
    exchange: ["NSE", "BSE"],
    status: "Listed",
    openDate: "2026-11-11",
    closeDate: "2026-11-14",
    allotmentDate: "2026-11-17",
    refundDate: "2026-11-18",
    creditDate: "2026-11-18",
    listingDate: "2026-11-19",
    priceBand: { min: 275, max: 290 },
    faceValue: 10,
    lotSize: 51,
    issueSizeCr: 760,
    freshIssueCr: 360,
    ofsCr: 400,
    gmp: -12,
    gmpUpdated: "19 Nov (Pre-list)",
    gmpHistory: [
      { date: "Nov 12", gmp: 5 },
      { date: "Nov 14", gmp: -2 },
      { date: "Nov 16", gmp: -6 },
      { date: "Nov 18", gmp: -12 }
    ],
    subscription: { qib: 1.32, nii: 1.65, retail: 2.48, total: 1.84 },
    listingPrice: 268,
    cmp: 254,
    registrar: "Bigshare Services",
    leadManagers: ["IIFL Capital", "Motilal Oswal"],
    rating: "Avoid",
    overview: "Operates coastal container feeder vessels and inland rail rakes linking western ports to northern ICDs.",
    objects: [
      "Refurbishment of 2 coastal vessels and debt reduction",
      "General corporate purposes"
    ],
    financials: [
      { year: "FY24", revenue: 640.0, pat: 38.0, eps: 8.2 },
      { year: "FY25", revenue: 685.0, pat: 39.4, eps: 8.4 },
      { year: "FY26", revenue: 710.0, pat: 36.8, eps: 7.9 }
    ],
    peRatio: 36.7
  },
  {
    id: "tactile-microsystems",
    name: "Tactile MicroSystems Ltd.",
    shortName: "Tactile Micro",
    ticker: "TACTILEMIC",
    sector: "Aerospace & Defence",
    segment: "SME",
    exchange: ["NSE Emerge"],
    status: "Listed",
    openDate: "2026-11-18",
    closeDate: "2026-11-21",
    allotmentDate: "2026-11-24",
    refundDate: "2026-11-25",
    creditDate: "2026-11-25",
    listingDate: "2026-11-26",
    priceBand: { min: 128, max: 135 },
    faceValue: 10,
    lotSize: 1000,
    issueSizeCr: 48.6,
    freshIssueCr: 48.6,
    ofsCr: 0,
    gmp: 82,
    gmpUpdated: "26 Nov (Pre-list)",
    gmpHistory: [
      { date: "Nov 19", gmp: 48 },
      { date: "Nov 21", gmp: 62 },
      { date: "Nov 23", gmp: 74 },
      { date: "Nov 25", gmp: 82 }
    ],
    subscription: { qib: 88.4, nii: 196.5, retail: 128.9, total: 134.2 },
    listingPrice: 224,
    cmp: 249,
    registrar: "Skyline Financial",
    leadManagers: ["Beeline Capital"],
    rating: "Subscribe",
    overview: "Designs ruggedized field computers, radar signal cards, and RF modules for defence PSUs and UAV integrators.",
    objects: [
      "Environmental & EMI/EMC testing chamber",
      "Working capital for defence PSU orders"
    ],
    financials: [
      { year: "FY24", revenue: 46.0, pat: 6.4, eps: 5.5 },
      { year: "FY25", revenue: 74.0, pat: 11.8, eps: 9.8 },
      { year: "FY26", revenue: 112.5, pat: 20.2, eps: 15.4 }
    ],
    peRatio: 8.8
  }
];

window.IPO_UTILS = {
  inr(num, decimals = 0) {
    if (num === null || num === undefined || Number.isNaN(num)) return "—";
    const s = Math.abs(num).toLocaleString("en-IN", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
    return num < 0 ? `-₹${s}` : `₹${s}`;
  },

  signedInr(num) {
    if (num === null || num === undefined || Number.isNaN(num)) return "—";
    const s = Math.abs(num).toLocaleString("en-IN");
    if (num > 0) return `+₹${s}`;
    if (num < 0) return `-₹${s}`;
    return "₹0";
  },

  date(iso) {
    if (!iso) return "TBA";
    const d = new Date(iso + "T00:00:00");
    return Number.isNaN(d.getTime())
      ? iso
      : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  },

  shortDate(iso) {
    if (!iso) return "TBA";
    const d = new Date(iso + "T00:00:00");
    return Number.isNaN(d.getTime())
      ? iso
      : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  },

  dateRange(a, b) {
    return `${this.shortDate(a)} – ${this.shortDate(b)}`;
  },

  priceBand(ipo) {
    if (ipo.priceBand.min === ipo.priceBand.max) return this.inr(ipo.priceBand.max);
    return `₹${ipo.priceBand.min.toLocaleString("en-IN")} – ₹${ipo.priceBand.max.toLocaleString("en-IN")}`;
  },

  estListing(ipo) {
    const base = ipo.priceBand.max;
    return {
      price: base + ipo.gmp,
      pct: (ipo.gmp / base) * 100
    };
  },

  listingPerf(ipo) {
    if (ipo.listingPrice == null) return null;
    const issue = ipo.priceBand.max;
    const gainRs = ipo.listingPrice - issue;
    const gainPct = (gainRs / issue) * 100;
    const curRs = ipo.cmp != null ? ipo.cmp - issue : null;
    const curPct = ipo.cmp != null ? (curRs / issue) * 100 : null;
    return { issue, listing: ipo.listingPrice, gainRs, gainPct, cmp: ipo.cmp, curRs, curPct };
  },

  daysLeft(closeIso) {
    const today = new Date("2026-12-07T00:00:00");
    const diff = Math.round((new Date(closeIso + "T00:00:00") - today) / 86400000);
    if (diff <= 0) return "Closes Today";
    if (diff === 1) return "1 day left";
    return `${diff} days left`;
  },

  daysToOpen(openIso) {
    const today = new Date("2026-12-07T00:00:00");
    const diff = Math.round((new Date(openIso + "T00:00:00") - today) / 86400000);
    if (diff <= 0) return "Opening Soon";
    if (diff === 1) return "Opens Tomorrow";
    return `Opens in ${diff}d`;
  }
};
