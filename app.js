(function () {
  const DATA = window.IPO_DATA || [];
  const U = window.IPO_UTILS;

  const state = {
    route: "/",
    query: "",
    status: "All",
    segment: "All",
    sector: "All",
    sort: "default",
    gmpOpenId: null,
    lots: 1
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusBadge(status) {
    const cls = {
      Open: "b-open",
      Upcoming: "b-upcoming",
      Closed: "b-closed",
      Listed: "b-listed"
    }[status] || "";
    const dot = status === "Open" ? '<span class="dot"></span>' : "";
    return `<span class="badge ${cls}">${dot}${esc(status)}</span>`;
  }

  function segBadge(seg) {
    return `<span class="badge ${seg === "SME" ? "b-sme" : "b-main"}">${esc(seg)}</span>`;
  }

  function gmpCell(ipo) {
    const est = U.estListing(ipo);
    const cls = ipo.gmp > 0 ? "gmp-pos" : ipo.gmp < 0 ? "gmp-neg" : "gmp-flat";
    const sign = est.pct > 0 ? "+" : "";
    return `
      <span class="gmp-tag ${cls}">${U.signedInr(ipo.gmp)} (${sign}${est.pct.toFixed(1)}%)</span>
      <div style="font-size:11px;color:var(--muted);margin-top:2px;">Est: <span class="mono">${U.inr(est.price)}</span></div>
    `;
  }

  function companyCell(ipo) {
    return `
      <div>
        <a href="#/ipo/${encodeURIComponent(ipo.id)}" class="co-link">${esc(ipo.name)}</a>
        <div class="co-sub">
          ${segBadge(ipo.segment)}
          <span>${esc(ipo.exchange.join(" / "))}</span>
          <span>&bull; ${esc(ipo.sector)}</span>
        </div>
      </div>
    `;
  }

  function sparkline(history, w = 88, h = 26) {
    if (!history || history.length < 2) return "";
    const vals = history.map((x) => x.gmp);
    const min = Math.min(...vals);
    const max = Math.max(...vals);
    const span = max - min || 1;
    const pts = vals.map((v, i) => {
      const x = 3 + (i / (vals.length - 1)) * (w - 6);
      const y = h - 3 - ((v - min) / span) * (h - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const stroke = vals[vals.length - 1] >= 0 ? "var(--green)" : "var(--red)";
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" points="${pts.join(" ")}" /></svg>`;
  }

  function gmpChartSvg(history) {
    if (!history || !history.length) return "";
    const w = 500, h = 165, padL = 42, padR = 16, padT = 18, padB = 26;
    const vals = history.map((d) => d.gmp);
    const minV = Math.min(0, ...vals);
    const maxV = Math.max(10, ...vals);
    const span = maxV - minV || 1;

    const pts = history.map((d, i) => ({
      x: padL + (i / Math.max(1, history.length - 1)) * (w - padL - padR),
      y: h - padB - ((d.gmp - minV) / span) * (h - padT - padB),
      date: d.date,
      gmp: d.gmp
    }));

    const zeroY = h - padB - ((0 - minV) / span) * (h - padT - padB);
    const line = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const color = vals[vals.length - 1] >= 0 ? "#059669" : "#dc2626";

    return `
      <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;">
        <line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - padR}" y2="${zeroY.toFixed(1)}" stroke="var(--border-2)" stroke-dasharray="4 4" />
        <text x="${padL - 6}" y="${zeroY.toFixed(1)}" text-anchor="end" dominant-baseline="middle" font-size="10" fill="var(--muted)" font-family="var(--mono)">₹0</text>
        <text x="${padL - 6}" y="${padT}" text-anchor="end" dominant-baseline="middle" font-size="10" fill="var(--muted)" font-family="var(--mono)">₹${maxV}</text>
        <polyline points="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        ${pts
          .map(
            (p) => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.8" fill="var(--card)" stroke="${color}" stroke-width="2" />
          <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)" font-family="var(--mono)">${p.gmp >= 0 ? "+" : ""}${p.gmp}</text>
          <text x="${p.x.toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10" fill="var(--muted)">${esc(p.date)}</text>`
          )
          .join("")}
      </svg>
    `;
  }

  function counts() {
    return {
      All: DATA.length,
      Open: DATA.filter((d) => d.status === "Open").length,
      Upcoming: DATA.filter((d) => d.status === "Upcoming").length,
      Closed: DATA.filter((d) => d.status === "Closed").length,
      Listed: DATA.filter((d) => d.status === "Listed").length
    };
  }

  function filterList(list, fixedStatus) {
    const q = state.query.trim().toLowerCase();
    const st = fixedStatus || state.status;

    let out = list.filter((d) => {
      if (st !== "All" && d.status !== st) return false;
      if (state.segment !== "All" && d.segment !== state.segment) return false;
      if (state.sector !== "All" && d.sector !== state.sector) return false;
      if (q && !`${d.name} ${d.shortName} ${d.ticker} ${d.sector}`.toLowerCase().includes(q)) return false;
      return true;
    });

    out = [...out];
    if (state.sort === "gmp") out.sort((a, b) => U.estListing(b).pct - U.estListing(a).pct);
    if (state.sort === "size") out.sort((a, b) => b.issueSizeCr - a.issueSizeCr);
    if (state.sort === "sub") out.sort((a, b) => (b.subscription?.total || 0) - (a.subscription?.total || 0));
    if (state.sort === "gain") out.sort((a, b) => (U.listingPerf(b)?.gainPct ?? -999) - (U.listingPerf(a)?.gainPct ?? -999));
    if (state.sort === "date") out.sort((a, b) => a.openDate.localeCompare(b.openDate));
    return out;
  }

  function renderFilterBar(showStatus) {
    const c = counts();
    const sectors = ["All", ...new Set(DATA.map((d) => d.sector))];

    return `
      <div class="filters">
        <div class="pill-group">
          ${
            showStatus
              ? ["All", "Open", "Upcoming", "Closed", "Listed"]
                  .map(
                    (s) =>
                      `<button type="button" class="pill ${state.status === s ? "active" : ""}" data-st="${s}">${s} (${c[s]})</button>`
                  )
                  .join("")
              : ["All", "Mainboard", "SME"]
                  .map(
                    (seg) =>
                      `<button type="button" class="pill ${state.segment === seg ? "active" : ""}" data-seg="${seg}">${
                        seg === "All" ? "All Segments" : seg
                      }</button>`
                  )
                  .join("")
          }
        </div>
        <div class="filter-inputs">
          <input type="search" class="input" id="local-q" placeholder="Filter company name..." value="${esc(state.query)}" />
          ${
            showStatus
              ? `<select class="input" id="seg-sel">
                  <option value="All" ${state.segment === "All" ? "selected" : ""}>All Segments</option>
                  <option value="Mainboard" ${state.segment === "Mainboard" ? "selected" : ""}>Mainboard</option>
                  <option value="SME" ${state.segment === "SME" ? "selected" : ""}>SME</option>
                </select>`
              : ""
          }
          <select class="input" id="sec-sel">
            ${sectors
              .map(
                (s) =>
                  `<option value="${esc(s)}" ${state.sector === s ? "selected" : ""}>${
                    s === "All" ? "All Sectors" : esc(s)
                  }</option>`
              )
              .join("")}
          </select>
          <select class="input" id="sort-sel">
            <option value="default" ${state.sort === "default" ? "selected" : ""}>Sort: Default</option>
            <option value="gmp" ${state.sort === "gmp" ? "selected" : ""}>Highest GMP %</option>
            <option value="gain" ${state.sort === "gain" ? "selected" : ""}>Highest Listing Gain %</option>
            <option value="sub" ${state.sort === "sub" ? "selected" : ""}>Highest Subscription</option>
            <option value="size" ${state.sort === "size" ? "selected" : ""}>Issue Size</option>
            <option value="date" ${state.sort === "date" ? "selected" : ""}>Open Date</option>
          </select>
        </div>
      </div>
    `;
  }

  function openCard(ipo) {
    const s = ipo.subscription;
    const cap = Math.max(s.qib, s.nii, s.retail, 5);
    const w = (v) => Math.min(100, Math.max(4, (v / cap) * 100)).toFixed(1);

    return `
      <div class="open-card">
        <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:5px;">
              ${statusBadge(ipo.status)}
              ${segBadge(ipo.segment)}
              <span class="badge b-main">${U.daysLeft(ipo.closeDate)}</span>
            </div>
            <a href="#/ipo/${encodeURIComponent(ipo.id)}" class="co-link" style="font-size:15.5px;">${esc(ipo.name)}</a>
            <div style="font-size:12px;color:var(--muted);margin-top:2px;">${esc(ipo.sector)} &bull; ${U.dateRange(ipo.openDate, ipo.closeDate)}</div>
          </div>
          <div class="tr">${gmpCell(ipo)}</div>
        </div>

        <div class="mini-stats">
          <div><small>Price Band</small><strong>${U.priceBand(ipo)}</strong></div>
          <div><small>Issue Size</small><strong>${U.inr(ipo.issueSizeCr)} Cr</strong></div>
          <div><small>Lot (${ipo.lotSize} sh)</small><strong>${U.inr(ipo.priceBand.max * ipo.lotSize)}</strong></div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;">
            <span style="color:var(--text-2);">Subscription</span>
            <span class="mono pos">${s.total.toFixed(2)}x Total</span>
          </div>
          ${["qib", "nii", "retail"]
            .map(
              (k) => `
            <div class="sub-row">
              <span style="color:var(--muted);font-weight:600;">${k.toUpperCase()}</span>
              <div class="bar-track"><div class="bar-fill" style="width:${w(s[k])}%"></div></div>
              <span class="mono tr">${s[k].toFixed(2)}x</span>
            </div>`
            )
            .join("")}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--border);">
          <span style="font-size:12px;color:var(--muted);">Review: <strong style="color:var(--text);">${esc(ipo.rating)}</strong></span>
          <a href="#/ipo/${encodeURIComponent(ipo.id)}" class="btn-primary">View Details &rarr;</a>
        </div>
      </div>
    `;
  }

  // Pages
  function homePage() {
    const open = DATA.filter((d) => d.status === "Open");
    const upcoming = DATA.filter((d) => d.status === "Upcoming");
    const closed = DATA.filter((d) => d.status === "Closed");
    const listed = DATA.filter((d) => d.status === "Listed");

    const openCr = open.reduce((s, d) => s + d.issueSizeCr, 0);
    const upCr = upcoming.reduce((s, d) => s + d.issueSizeCr, 0);
    const perfs = listed.map((d) => U.listingPerf(d));
    const avgGain = perfs.reduce((s, p) => s + p.gainPct, 0) / Math.max(1, perfs.length);
    const winners = perfs.filter((p) => p.gainPct > 0).length;

    const topGmp = [...DATA]
      .filter((d) => d.status !== "Listed")
      .sort((a, b) => U.estListing(b).pct - U.estListing(a).pct)
      .slice(0, 5);

    return `
      <div class="page-top">
        <div>
          <h1>IPO Market Overview</h1>
          <p>Quick view of Open, Upcoming, Closed, and Recently Listed Mainboard &amp; SME IPOs.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="#/gmp" class="btn-ghost">GMP Tracker</a>
          <a href="#/performance" class="btn-ghost">Listing Performance</a>
          <a href="#/screener" class="btn-primary">Search &amp; Filter</a>
        </div>
      </div>

      <div class="kpi-grid">
        <a href="#/open" class="kpi-card">
          <span class="kpi-label">Open IPOs</span>
          <span class="kpi-val">${open.length}</span>
          <div class="kpi-foot"><span>Total: ${U.inr(openCr)} Cr</span><span class="pos">View &rarr;</span></div>
        </a>
        <a href="#/upcoming" class="kpi-card">
          <span class="kpi-label">Upcoming IPOs</span>
          <span class="kpi-val">${upcoming.length}</span>
          <div class="kpi-foot"><span>Pipeline: ${U.inr(upCr)} Cr</span><span style="color:var(--accent);">Schedule &rarr;</span></div>
        </a>
        <a href="#/closed" class="kpi-card">
          <span class="kpi-label">Closed / Allotment</span>
          <span class="kpi-val">${closed.length}</span>
          <div class="kpi-foot"><span>Awaiting listing</span><span style="color:var(--amber);">Track &rarr;</span></div>
        </a>
        <a href="#/performance" class="kpi-card">
          <span class="kpi-label">Avg. Listing Gain</span>
          <span class="kpi-val ${avgGain >= 0 ? "pos" : "neg"}">${avgGain >= 0 ? "+" : ""}${avgGain.toFixed(1)}%</span>
          <div class="kpi-foot"><span>${winners}/${listed.length} positive</span><span style="color:var(--purple);">Details &rarr;</span></div>
        </a>
      </div>

      <section class="card">
        <div class="card-head">
          <h2>Current / Open IPOs</h2>
          <a href="#/open" class="link-more">View all (${open.length}) &rarr;</a>
        </div>
        <div class="card-body">
          <div class="grid-2" style="margin-bottom:0;">
            ${open.map(openCard).join("")}
          </div>
        </div>
      </section>

      <div class="grid-2">
        <section class="card" style="margin-bottom:0;">
          <div class="card-head">
            <h2>Upcoming IPOs</h2>
            <a href="#/upcoming" class="link-more">All (${upcoming.length}) &rarr;</a>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Company</th><th>Dates</th><th class="tr">Price Band</th><th class="tr">Size (Cr)</th></tr></thead>
              <tbody>
                ${upcoming
                  .map(
                    (d) => `
                  <tr>
                    <td>
                      <a href="#/ipo/${encodeURIComponent(d.id)}" class="co-link">${esc(d.shortName)}</a>
                      <div class="co-sub">${segBadge(d.segment)} <span>${U.daysToOpen(d.openDate)}</span></div>
                    </td>
                    <td class="mono">${U.dateRange(d.openDate, d.closeDate)}</td>
                    <td class="mono tr">${U.priceBand(d)}</td>
                    <td class="mono tr">${U.inr(d.issueSizeCr)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card" style="margin-bottom:0;">
          <div class="card-head">
            <h2>Top GMP Movers (Dummy)</h2>
            <a href="#/gmp" class="link-more">Full GMP &rarr;</a>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Company</th><th>Status</th><th>Trend</th><th class="tr">GMP</th></tr></thead>
              <tbody>
                ${topGmp
                  .map(
                    (d) => `
                  <tr>
                    <td>
                      <a href="#/ipo/${encodeURIComponent(d.id)}" class="co-link">${esc(d.shortName)}</a>
                      <div class="co-sub">${U.priceBand(d)}</div>
                    </td>
                    <td>${statusBadge(d.status)}</td>
                    <td>${sparkline(d.gmpHistory, 70, 22)}</td>
                    <td class="tr">${gmpCell(d)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section class="card">
        <div class="card-head">
          <h2>Recently Listed IPOs</h2>
          <a href="#/performance" class="link-more">Listing Performance &rarr;</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Company</th><th>Listed On</th><th class="tr">Issue Price</th>
                <th class="tr">Listing Price</th><th class="tr">Listing Gain/Loss</th><th class="tr">CMP</th><th class="tr">Sub</th>
              </tr>
            </thead>
            <tbody>
              ${listed
                .map((d) => {
                  const p = U.listingPerf(d);
                  return `
                  <tr>
                    <td>${companyCell(d)}</td>
                    <td class="mono">${U.date(d.listingDate)}</td>
                    <td class="mono tr">${U.inr(p.issue)}</td>
                    <td class="mono tr"><strong>${U.inr(p.listing)}</strong></td>
                    <td class="mono tr ${p.gainPct >= 0 ? "pos" : "neg"}">${U.signedInr(p.gainRs)} (${p.gainPct >= 0 ? "+" : ""}${p.gainPct.toFixed(1)}%)</td>
                    <td class="mono tr">${U.inr(p.cmp)}</td>
                    <td class="mono tr">${d.subscription.total.toFixed(2)}x</td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function openPage() {
    const items = filterList(DATA, "Open");
    return `
      <div class="page-top"><div><h1>Current / Open IPOs</h1><p>IPOs currently accepting bids.</p></div></div>
      ${renderFilterBar(false)}
      ${
        !items.length
          ? `<div class="card"><div class="empty">No open IPOs match your filter.</div></div>`
          : `<div class="grid-2">${items.map(openCard).join("")}</div>`
      }
    `;
  }

  function upcomingPage() {
    const items = filterList(DATA, "Upcoming");
    return `
      <div class="page-top"><div><h1>Upcoming IPOs</h1><p>Companies scheduled to open soon.</p></div></div>
      ${renderFilterBar(false)}
      <div class="card">
        ${
          !items.length
            ? `<div class="empty">No upcoming IPOs match your filter.</div>`
            : `<div class="table-wrap"><table>
                <thead><tr><th>Company</th><th>Open – Close</th><th>Tentative Listing</th><th class="tr">Price Band</th><th class="tr">Lot</th><th class="tr">Min Inv.</th><th class="tr">Size</th><th class="tr">GMP</th></tr></thead>
                <tbody>
                  ${items
                    .map(
                      (d) => `
                    <tr>
                      <td>${companyCell(d)}</td>
                      <td class="mono">${U.dateRange(d.openDate, d.closeDate)}<div style="font-size:11px;color:var(--accent);">${U.daysToOpen(d.openDate)}</div></td>
                      <td class="mono">${U.date(d.listingDate)}</td>
                      <td class="mono tr">${U.priceBand(d)}</td>
                      <td class="mono tr">${d.lotSize}</td>
                      <td class="mono tr">${U.inr(d.priceBand.max * d.lotSize)}</td>
                      <td class="mono tr">${U.inr(d.issueSizeCr)} Cr</td>
                      <td class="tr">${gmpCell(d)}</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table></div>`
        }
      </div>
    `;
  }

  function closedPage() {
    const items = filterList(DATA, "Closed");
    return `
      <div class="page-top"><div><h1>Closed IPOs</h1><p>Issues whose subscription window has closed.</p></div></div>
      ${renderFilterBar(false)}
      <div class="card">
        ${
          !items.length
            ? `<div class="empty">No closed IPOs match your filter.</div>`
            : `<div class="table-wrap"><table>
                <thead><tr><th>Company</th><th>Dates</th><th>Allotment</th><th>Listing Date</th><th class="tr">Price Band</th><th class="tr">Size</th><th class="tr">Total Sub</th><th class="tr">GMP</th></tr></thead>
                <tbody>
                  ${items
                    .map(
                      (d) => `
                    <tr>
                      <td>${companyCell(d)}</td>
                      <td class="mono">${U.dateRange(d.openDate, d.closeDate)}</td>
                      <td class="mono">${U.date(d.allotmentDate)}</td>
                      <td class="mono"><strong>${U.date(d.listingDate)}</strong></td>
                      <td class="mono tr">${U.priceBand(d)}</td>
                      <td class="mono tr">${U.inr(d.issueSizeCr)} Cr</td>
                      <td class="mono tr"><strong>${d.subscription.total.toFixed(2)}x</strong></td>
                      <td class="tr">${gmpCell(d)}</td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table></div>`
        }
      </div>
    `;
  }

  function listedPage() {
    const items = filterList(DATA, "Listed");
    return `
      <div class="page-top">
        <div><h1>Recently Listed IPOs</h1><p>Recent listings with issue vs. listing prices.</p></div>
        <a href="#/performance" class="btn-primary">Listing Performance &rarr;</a>
      </div>
      ${renderFilterBar(false)}
      <div class="card">
        ${
          !items.length
            ? `<div class="empty">No listed IPOs match your filter.</div>`
            : `<div class="table-wrap"><table>
                <thead><tr><th>Company</th><th>Listed On</th><th class="tr">Size</th><th class="tr">Issue Price</th><th class="tr">Listing Price</th><th class="tr">Listing Gain/Loss</th><th class="tr">CMP</th><th class="tr">Sub</th></tr></thead>
                <tbody>
                  ${items
                    .map((d) => {
                      const p = U.listingPerf(d);
                      return `
                      <tr>
                        <td>${companyCell(d)}</td>
                        <td class="mono">${U.date(d.listingDate)}</td>
                        <td class="mono tr">${U.inr(d.issueSizeCr)} Cr</td>
                        <td class="mono tr">${U.inr(p.issue)}</td>
                        <td class="mono tr"><strong>${U.inr(p.listing)}</strong></td>
                        <td class="mono tr ${p.gainPct >= 0 ? "pos" : "neg"}">${U.signedInr(p.gainRs)} (${p.gainPct >= 0 ? "+" : ""}${p.gainPct.toFixed(2)}%)</td>
                        <td class="mono tr">${U.inr(p.cmp)} <div class="${p.curPct >= 0 ? "pos" : "neg"}" style="font-size:11px;">${p.curPct >= 0 ? "+" : ""}${p.curPct.toFixed(1)}%</div></td>
                        <td class="mono tr">${d.subscription.total.toFixed(2)}x</td>
                      </tr>`;
                    })
                    .join("")}
                </tbody>
              </table></div>`
        }
      </div>
    `;
  }

  function gmpPage() {
    const items = filterList(DATA);
    const active = DATA.filter((d) => d.status !== "Listed");
    const posCount = active.filter((d) => d.gmp > 0).length;
    const avgPct = active.reduce((s, d) => s + U.estListing(d).pct, 0) / Math.max(1, active.length);
    const top = [...active].sort((a, b) => U.estListing(b).pct - U.estListing(a).pct)[0];

    return `
      <div class="page-top"><div><h1>IPO GMP Tracker</h1><p>Dummy grey market premium, estimated listing prices, and per-lot estimates.</p></div></div>

      <div class="kpi-grid">
        <div class="kpi-card"><span class="kpi-label">Active GMP Issues</span><span class="kpi-val">${active.length}</span><div class="kpi-foot"><span>Open, Upcoming &amp; Closed</span></div></div>
        <div class="kpi-card"><span class="kpi-label">Positive / Negative</span><span class="kpi-val"><span class="pos">${posCount}</span> / <span class="neg">${active.length - posCount}</span></span><div class="kpi-foot"><span>Sentiment split</span></div></div>
        <div class="kpi-card"><span class="kpi-label">Avg. Expected Gain</span><span class="kpi-val ${avgPct >= 0 ? "pos" : "neg"}">${avgPct >= 0 ? "+" : ""}${avgPct.toFixed(1)}%</span><div class="kpi-foot"><span>Active pipeline</span></div></div>
        <a href="#/ipo/${encodeURIComponent(top.id)}" class="kpi-card"><span class="kpi-label">Top GMP %</span><span class="kpi-val pos">+${U.estListing(top).pct.toFixed(1)}%</span><div class="kpi-foot"><span>${esc(top.shortName)}</span><span>Details &rarr;</span></div></a>
      </div>

      ${renderFilterBar(true)}

      <div class="card">
        <div class="card-head">
          <h2>GMP Table (${items.length})</h2>
          <span style="font-size:12px;color:var(--muted);">Click "Trend" to inspect daily history</span>
        </div>
        ${
          !items.length
            ? `<div class="empty">No matching IPOs.</div>`
            : `<div class="table-wrap"><table>
                <thead><tr><th>Company</th><th>Status</th><th class="tr">Price</th><th class="tr">GMP</th><th class="tr">Est. Listing</th><th class="tr">Est. Profit / Lot</th><th>Trend</th><th>Updated</th><th></th></tr></thead>
                <tbody>
                  ${items
                    .map((d) => {
                      const est = U.estListing(d);
                      const lotProfit = d.gmp * d.lotSize;
                      const isOpen = state.gmpOpenId === d.id;
                      return `
                      <tr>
                        <td>${companyCell(d)}</td>
                        <td>${statusBadge(d.status)}</td>
                        <td class="mono tr">${U.inr(d.priceBand.max)}</td>
                        <td class="tr"><span class="gmp-tag ${d.gmp > 0 ? "gmp-pos" : d.gmp < 0 ? "gmp-neg" : "gmp-flat"}">${U.signedInr(d.gmp)}</span></td>
                        <td class="mono tr"><strong>${U.inr(est.price)}</strong><div class="${est.pct >= 0 ? "pos" : "neg"}" style="font-size:11px;">${est.pct >= 0 ? "+" : ""}${est.pct.toFixed(1)}%</div></td>
                        <td class="mono tr ${lotProfit >= 0 ? "pos" : "neg"}">${U.signedInr(lotProfit)}</td>
                        <td>${sparkline(d.gmpHistory)}</td>
                        <td class="mono" style="font-size:11.5px;color:var(--muted);">${esc(d.gmpUpdated)}</td>
                        <td><button type="button" class="btn-ghost" data-gmp-toggle="${esc(d.id)}" style="padding:4px 9px;">${isOpen ? "Hide" : "Trend"}</button></td>
                      </tr>
                      ${
                        isOpen
                          ? `<tr style="background:var(--subtle);"><td colspan="9" style="padding:16px;">
                              <div class="gmp-drawer">
                                <div style="background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;">${gmpChartSvg(d.gmpHistory)}</div>
                                <table style="background:var(--card);border:1px solid var(--border);border-radius:8px;">
                                  <thead><tr><th>Date</th><th class="tr">GMP</th><th class="tr">Est. Price</th></tr></thead>
                                  <tbody>
                                    ${[...d.gmpHistory]
                                      .reverse()
                                      .map(
                                        (h) => `<tr><td class="mono">${esc(h.date)}</td><td class="mono tr ${h.gmp >= 0 ? "pos" : "neg"}">${U.signedInr(h.gmp)}</td><td class="mono tr">${U.inr(d.priceBand.max + h.gmp)}</td></tr>`
                                      )
                                      .join("")}
                                  </tbody>
                                </table>
                              </div>
                            </td></tr>`
                          : ""
                      }`;
                    })
                    .join("")}
                </tbody>
              </table></div>`
        }
      </div>
      <div class="note-box">Note: Grey Market Premium (GMP) numbers shown here are dummy sample values for demonstration only.</div>
    `;
  }

  function performancePage() {
    const listedAll = DATA.filter((d) => d.status === "Listed");
    const items = filterList(listedAll, "Listed");
    const perfs = listedAll.map((d) => ({ ipo: d, perf: U.listingPerf(d) }));
    const avgGain = perfs.reduce((s, p) => s + p.perf.gainPct, 0) / Math.max(1, perfs.length);
    const posCount = perfs.filter((p) => p.perf.gainPct > 0).length;
    const best = [...perfs].sort((a, b) => b.perf.gainPct - a.perf.gainPct)[0];

    const maxPrice = Math.max(...items.map((d) => Math.max(d.priceBand.max, d.listingPrice || 0)), 100);

    return `
      <div class="page-top"><div><h1>Listing Performance</h1><p>Dummy issue price vs. listing price and listing day gain/loss.</p></div></div>

      <div class="kpi-grid">
        <div class="kpi-card"><span class="kpi-label">Listed Tracked</span><span class="kpi-val">${listedAll.length}</span><div class="kpi-foot"><span>${posCount} gains &bull; ${listedAll.length - posCount} losses</span></div></div>
        <div class="kpi-card"><span class="kpi-label">Positive Debuts</span><span class="kpi-val">${((posCount / Math.max(1, listedAll.length)) * 100).toFixed(0)}%</span><div class="kpi-foot"><span>Hit rate</span></div></div>
        <div class="kpi-card"><span class="kpi-label">Avg. Listing Gain</span><span class="kpi-val ${avgGain >= 0 ? "pos" : "neg"}">${avgGain >= 0 ? "+" : ""}${avgGain.toFixed(2)}%</span><div class="kpi-foot"><span>Across recent listings</span></div></div>
        <a href="#/ipo/${encodeURIComponent(best.ipo.id)}" class="kpi-card"><span class="kpi-label">Top Performer</span><span class="kpi-val pos">+${best.perf.gainPct.toFixed(1)}%</span><div class="kpi-foot"><span>${esc(best.ipo.shortName)}</span><span>View &rarr;</span></div></a>
      </div>

      ${renderFilterBar(false)}

      <section class="card">
        <div class="card-head">
          <h2>Issue Price vs. Listing Price</h2>
          <span style="font-size:12px;color:var(--muted);">Grey = Issue Price &bull; Green/Red = Listing Price</span>
        </div>
        <div class="card-body">
          ${
            !items.length
              ? `<div class="empty">No matching listed IPOs.</div>`
              : items
                  .map((d) => {
                    const p = U.listingPerf(d);
                    const iw = ((p.issue / maxPrice) * 100).toFixed(1);
                    const lw = ((p.listing / maxPrice) * 100).toFixed(1);
                    const isPos = p.gainPct >= 0;
                    return `
                    <div class="perf-row">
                      <div>
                        <a href="#/ipo/${encodeURIComponent(d.id)}" class="co-link">${esc(d.shortName)}</a>
                        <div style="font-size:11px;color:var(--muted);">${U.shortDate(d.listingDate)} &bull; ${esc(d.segment)}</div>
                      </div>
                      <div>
                        <div class="perf-bar-line">
                          <div class="perf-fill" style="width:${iw}%;background:#94a3b8;"></div>
                          <span class="mono" style="font-size:11.5px;color:var(--muted);">${U.inr(p.issue)}</span>
                        </div>
                        <div class="perf-bar-line">
                          <div class="perf-fill" style="width:${lw}%;background:${isPos ? "var(--green)" : "var(--red)"};"></div>
                          <span class="mono" style="font-size:12px;font-weight:700;">${U.inr(p.listing)}</span>
                        </div>
                      </div>
                      <div class="mono tr ${isPos ? "pos" : "neg"}">
                        <div>${isPos ? "+" : ""}${p.gainPct.toFixed(2)}%</div>
                        <div style="font-size:11px;">(${U.signedInr(p.gainRs)})</div>
                      </div>
                    </div>`;
                  })
                  .join("")
          }
        </div>
      </section>

      <section class="card">
        <div class="card-head"><h2>Performance Table</h2></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Company</th><th>Listed On</th><th class="tr">Issue Price</th><th class="tr">Listing Price</th><th class="tr">Listing Gain/Loss</th><th class="tr">CMP</th><th class="tr">Current Gain</th><th class="tr">Sub</th></tr></thead>
          <tbody>
            ${items
              .map((d) => {
                const p = U.listingPerf(d);
                return `
                <tr>
                  <td>${companyCell(d)}</td>
                  <td class="mono">${U.date(d.listingDate)}</td>
                  <td class="mono tr">${U.inr(p.issue)}</td>
                  <td class="mono tr"><strong>${U.inr(p.listing)}</strong></td>
                  <td class="mono tr ${p.gainPct >= 0 ? "pos" : "neg"}">${U.signedInr(p.gainRs)} (${p.gainPct >= 0 ? "+" : ""}${p.gainPct.toFixed(2)}%)</td>
                  <td class="mono tr">${U.inr(p.cmp)}</td>
                  <td class="mono tr ${p.curPct >= 0 ? "pos" : "neg"}">${U.signedInr(p.curRs)} (${p.curPct >= 0 ? "+" : ""}${p.curPct.toFixed(2)}%)</td>
                  <td class="mono tr">${d.subscription.total.toFixed(2)}x</td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table></div>
      </section>
    `;
  }

  function screenerPage() {
    const items = filterList(DATA);
    return `
      <div class="page-top">
        <div><h1>Search &amp; Filter IPOs</h1><p>Search by company name and filter by status, segment, or sector.</p></div>
        <button type="button" class="btn-ghost" id="reset-btn">Reset Filters</button>
      </div>
      ${renderFilterBar(true)}
      <div class="card">
        <div class="card-head"><h2>Results (${items.length} of ${DATA.length})</h2></div>
        ${
          !items.length
            ? `<div class="empty">No IPOs match your search or filters.</div>`
            : `<div class="table-wrap"><table>
                <thead><tr><th>Company</th><th>Status</th><th>Dates</th><th class="tr">Price Band</th><th class="tr">Lot</th><th class="tr">Size</th><th class="tr">Sub</th><th class="tr">GMP / Listing</th><th></th></tr></thead>
                <tbody>
                  ${items
                    .map((d) => {
                      const p = U.listingPerf(d);
                      const col = p
                        ? `<span class="mono ${p.gainPct >= 0 ? "pos" : "neg"}">${U.inr(p.listing)} (${p.gainPct >= 0 ? "+" : ""}${p.gainPct.toFixed(1)}%)</span>`
                        : gmpCell(d);
                      return `
                      <tr>
                        <td>${companyCell(d)}</td>
                        <td>${statusBadge(d.status)}</td>
                        <td class="mono">${U.dateRange(d.openDate, d.closeDate)}</td>
                        <td class="mono tr">${U.priceBand(d)}</td>
                        <td class="mono tr">${d.lotSize}</td>
                        <td class="mono tr">${U.inr(d.issueSizeCr)} Cr</td>
                        <td class="mono tr">${d.subscription ? d.subscription.total.toFixed(2) + "x" : "—"}</td>
                        <td class="tr">${col}</td>
                        <td class="tr"><a href="#/ipo/${encodeURIComponent(d.id)}" class="btn-ghost" style="padding:5px 9px;">Details</a></td>
                      </tr>`;
                    })
                    .join("")}
                </tbody>
              </table></div>`
        }
      </div>
    `;
  }

  function detailsPage(id) {
    const ipo = DATA.find((d) => d.id === id);
    if (!ipo) {
      return `<div class="card"><div class="empty"><h2>IPO not found</h2><a href="#/" class="btn-primary">Back to Home</a></div></div>`;
    }

    const est = U.estListing(ipo);
    const perf = U.listingPerf(ipo);
    const today = "2026-12-07";
    const statusPath = { Open: "/open", Upcoming: "/upcoming", Closed: "/closed", Listed: "/listed" }[ipo.status] || "/";

    const lots = Math.max(1, state.lots);
    const shares = lots * ipo.lotSize;
    const amount = shares * ipo.priceBand.max;
    const estProfit = shares * ipo.gmp;

    const steps = [
      ["Open", ipo.openDate],
      ["Close", ipo.closeDate],
      ["Allotment", ipo.allotmentDate],
      ["Refunds", ipo.refundDate],
      ["Demat Credit", ipo.creditDate],
      ["Listing", ipo.listingDate]
    ];

    return `
      <div class="crumb">
        <a href="#/">Overview</a> / <a href="#${statusPath}">${esc(ipo.status)} IPOs</a> / <span>${esc(ipo.name)}</span>
      </div>

      <section class="hero-card">
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            ${statusBadge(ipo.status)} ${segBadge(ipo.segment)}
            <span class="badge b-main">${esc(ipo.exchange.join(" & "))}</span>
            <span class="badge b-main">Review: ${esc(ipo.rating)}</span>
          </div>
          <h1 style="margin:0;font-size:23px;">${esc(ipo.name)}</h1>
          <div style="font-size:13px;color:var(--muted);margin-top:4px;">Ticker: <span class="mono">${esc(ipo.ticker)}</span> &bull; ${esc(ipo.sector)}</div>
        </div>
        <div class="tr">
          ${
            perf
              ? `<small style="color:var(--muted);font-weight:600;">LISTING PRICE</small>
                 <div class="mono ${perf.gainPct >= 0 ? "pos" : "neg"}" style="font-size:22px;font-weight:800;">
                   ${U.inr(perf.listing)} (${perf.gainPct >= 0 ? "+" : ""}${perf.gainPct.toFixed(2)}%)
                 </div>
                 <small style="color:var(--muted);">Issue: ${U.inr(perf.issue)} &bull; CMP: ${U.inr(perf.cmp)}</small>`
              : `<small style="color:var(--muted);font-weight:600;">DUMMY GMP</small><div>${gmpCell(ipo)}</div>`
          }
        </div>
      </section>

      <div class="grid-4">
        <div class="spec-box"><small>Price Band</small><strong>${U.priceBand(ipo)}</strong><span>Face Value: ₹${ipo.faceValue}</span></div>
        <div class="spec-box"><small>Lot Size</small><strong>${ipo.lotSize} Shares</strong><span>Min: ${U.inr(ipo.lotSize * ipo.priceBand.max)}</span></div>
        <div class="spec-box"><small>Issue Size</small><strong>${U.inr(ipo.issueSizeCr)} Cr</strong><span>Fresh: ₹${ipo.freshIssueCr} Cr | OFS: ₹${ipo.ofsCr} Cr</span></div>
        <div class="spec-box"><small>${ipo.subscription ? "Subscription" : "P/E (FY26)"}</small><strong class="${ipo.subscription ? "pos" : ""}">${ipo.subscription ? ipo.subscription.total.toFixed(2) + "x" : ipo.peRatio + "x"}</strong><span>P/E Ratio: ${ipo.peRatio}x</span></div>
      </div>

      <section class="card">
        <div class="card-head">
          <h2>IPO Important Dates</h2>
          <span style="font-size:12px;color:var(--muted);">Registrar: ${esc(ipo.registrar)}</span>
        </div>
        <div class="card-body">
          <div class="timeline">
            ${steps.map(([lbl, dt]) => `<div class="t-step ${dt <= today ? "done" : ""}"><small>${lbl}</small><strong>${U.date(dt)}</strong></div>`).join("")}
          </div>
        </div>
      </section>

      <div class="detail-cols">
        <div>
          <section class="card">
            <div class="card-head"><h2>Company Overview &amp; Objects</h2></div>
            <div class="card-body">
              <p style="margin-top:0;color:var(--text-2);">${esc(ipo.overview)}</p>
              <strong style="font-size:13px;">Objects of the Issue:</strong>
              <ul style="margin:8px 0 0;padding-left:18px;color:var(--text-2);">
                ${ipo.objects.map((o) => `<li style="margin-bottom:5px;">${esc(o)}</li>`).join("")}
              </ul>
            </div>
          </section>

          <section class="card">
            <div class="card-head"><h2>Financials (₹ Cr)</h2></div>
            <div class="table-wrap"><table>
              <thead><tr><th>Year</th><th class="tr">Revenue</th><th class="tr">PAT</th><th class="tr">EPS (₹)</th></tr></thead>
              <tbody>
                ${ipo.financials.map((f) => `<tr><td class="mono"><strong>${esc(f.year)}</strong></td><td class="mono tr">${f.revenue.toFixed(1)}</td><td class="mono tr">${f.pat.toFixed(1)}</td><td class="mono tr">${f.eps.toFixed(1)}</td></tr>`).join("")}
              </tbody>
            </table></div>
          </section>

          <section class="card">
            <div class="card-head"><h2>GMP Trend (Dummy)</h2><span class="gmp-tag ${ipo.gmp >= 0 ? "gmp-pos" : "gmp-neg"}">${U.signedInr(ipo.gmp)}</span></div>
            <div class="card-body">${gmpChartSvg(ipo.gmpHistory)}</div>
          </section>
        </div>

        <div>
          <section class="card">
            <div class="card-head"><h2>Subscription Status</h2></div>
            <div class="card-body">
              ${
                ipo.subscription
                  ? `<div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span>Total Demand</span><strong class="mono pos" style="font-size:18px;">${ipo.subscription.total.toFixed(2)}x</strong></div>
                     ${["qib", "nii", "retail"]
                       .map((k) => {
                         const v = ipo.subscription[k];
                         const maxS = Math.max(ipo.subscription.qib, ipo.subscription.nii, ipo.subscription.retail, 5);
                         return `<div class="sub-row"><span style="font-weight:600;color:var(--muted);">${k.toUpperCase()}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, Math.max(4, (v / maxS) * 100)).toFixed(1)}%"></div></div><span class="mono tr">${v.toFixed(2)}x</span></div>`;
                       })
                       .join("")}`
                  : `<p style="margin:0;color:var(--muted);">Opens on <strong>${U.date(ipo.openDate)}</strong>.</p>`
              }
            </div>
          </section>

          <section class="card">
            <div class="card-head"><h2>Lot Size Calculator</h2></div>
            <div class="card-body">
              <div class="calc-row">
                <span>Lots</span>
                <div class="stepper">
                  <button type="button" id="lot-dec">-</button>
                  <span>${lots}</span>
                  <button type="button" id="lot-inc">+</button>
                </div>
              </div>
              <div class="calc-row"><span>Shares</span><strong class="mono">${shares.toLocaleString("en-IN")}</strong></div>
              <div class="calc-row"><span>Investment</span><strong class="mono">${U.inr(amount)}</strong></div>
              <div class="calc-row"><span>Est. Profit @ GMP</span><strong class="mono ${estProfit >= 0 ? "pos" : "neg"}">${U.signedInr(estProfit)} (${est.pct >= 0 ? "+" : ""}${est.pct.toFixed(1)}%)</strong></div>
            </div>
          </section>

          <section class="card">
            <div class="card-head"><h2>Lead Managers</h2></div>
            <div class="card-body">
              <ul style="margin:0;padding-left:18px;color:var(--text-2);">
                ${ipo.leadManagers.map((m) => `<li>${esc(m)}</li>`).join("")}
              </ul>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  // Chrome & Routing
  function renderTicker() {
    const open = DATA.filter((d) => d.status === "Open");
    const html = [
      `<span class="ticker-item"><strong>OPEN:</strong> <span style="color:#34d399;">${open.length} Active</span></span>`,
      ...open.slice(0, 3).map((d) => {
        const c = d.gmp >= 0 ? "#34d399" : "#f87171";
        return `<a href="#/ipo/${d.id}" class="ticker-item"><span>${esc(d.shortName)}</span> <span class="mono">${d.subscription.total.toFixed(1)}x</span> <span class="mono" style="color:${c};">GMP ${U.signedInr(d.gmp)}</span></a>`;
      })
    ].join("");
    document.getElementById("ticker-row").innerHTML = html;
  }

  function renderNav() {
    const c = counts();
    const links = [
      ["/", "Overview", null],
      ["/open", "Open IPOs", c.Open],
      ["/upcoming", "Upcoming IPOs", c.Upcoming],
      ["/closed", "Closed IPOs", c.Closed],
      ["/listed", "Recently Listed", c.Listed],
      ["/gmp", "IPO GMP", null],
      ["/performance", "Listing Performance", null],
      ["/screener", "Search & Filter", c.All]
    ];
    document.getElementById("nav-tabs").innerHTML = links
      .map(
        ([path, label, n]) =>
          `<a href="#${path}" class="nav-tab ${state.route === path ? "active" : ""}">${esc(label)}${
            n !== null ? `<span class="nav-count">${n}</span>` : ""
          }</a>`
      )
      .join("");
  }

  function bindEvents() {
    const app = document.getElementById("app");
    app.querySelectorAll("[data-st]").forEach((b) =>
      b.addEventListener("click", () => {
        state.status = b.getAttribute("data-st");
        render();
      })
    );
    app.querySelectorAll("[data-seg]").forEach((b) =>
      b.addEventListener("click", () => {
        state.segment = b.getAttribute("data-seg");
        render();
      })
    );

    const lq = document.getElementById("local-q");
    if (lq) {
      lq.addEventListener("input", (e) => {
        const pos = e.target.selectionStart;
        state.query = e.target.value;
        render();
        const el = document.getElementById("local-q");
        if (el) {
          el.focus();
          el.setSelectionRange(pos, pos);
        }
      });
    }

    const segSel = document.getElementById("seg-sel");
    if (segSel) segSel.addEventListener("change", (e) => { state.segment = e.target.value; render(); });

    const secSel = document.getElementById("sec-sel");
    if (secSel) secSel.addEventListener("change", (e) => { state.sector = e.target.value; render(); });

    const sortSel = document.getElementById("sort-sel");
    if (sortSel) sortSel.addEventListener("change", (e) => { state.sort = e.target.value; render(); });

    const resetBtn = document.getElementById("reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.query = "";
        state.status = "All";
        state.segment = "All";
        state.sector = "All";
        state.sort = "default";
        render();
      });
    }

    app.querySelectorAll("[data-gmp-toggle]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.getAttribute("data-gmp-toggle");
        state.gmpOpenId = state.gmpOpenId === id ? null : id;
        render();
      })
    );

    const dec = document.getElementById("lot-dec");
    const inc = document.getElementById("lot-inc");
    if (dec && inc) {
      dec.addEventListener("click", () => { state.lots = Math.max(1, state.lots - 1); render(); });
      inc.addEventListener("click", () => { state.lots = Math.min(50, state.lots + 1); render(); });
    }
  }

  function setupSearch() {
    const input = document.getElementById("global-search");
    const menu = document.getElementById("search-menu");
    const wrap = document.getElementById("search-wrap");

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        menu.classList.remove("open");
        return;
      }
      const hits = DATA.filter((d) => `${d.name} ${d.ticker} ${d.sector}`.toLowerCase().includes(q)).slice(0, 6);
      menu.innerHTML = hits.length
        ? hits
            .map(
              (d) => `
            <div class="search-item" data-id="${esc(d.id)}">
              <div><strong>${esc(d.name)}</strong><div style="font-size:11.5px;color:var(--muted);">${esc(d.segment)} &bull; ${esc(d.sector)}</div></div>
              ${statusBadge(d.status)}
            </div>`
            )
            .join("")
        : `<div class="search-item">No matches found</div>`;
      menu.classList.add("open");
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        state.query = input.value.trim();
        menu.classList.remove("open");
        window.location.hash = "#/screener";
      } else if (e.key === "Escape") {
        menu.classList.remove("open");
      }
    });

    menu.addEventListener("click", (e) => {
      const row = e.target.closest("[data-id]");
      if (!row) return;
      menu.classList.remove("open");
      input.value = "";
      window.location.hash = `#/ipo/${encodeURIComponent(row.getAttribute("data-id"))}`;
    });

    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) menu.classList.remove("open");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && !["INPUT", "SELECT"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        input.focus();
      }
    });
  }

  function setupTheme() {
    const btn = document.getElementById("theme-btn");
    function apply(t) {
      document.documentElement.setAttribute("data-theme", t);
      btn.textContent = t === "dark" ? "Light" : "Dark";
      try { localStorage.setItem("ipo-pulse-theme", t); } catch (_) {}
    }
    let saved = "light";
    try { saved = localStorage.getItem("ipo-pulse-theme") || "light"; } catch (_) {}
    apply(saved);
    btn.addEventListener("click", () => {
      apply(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  function render() {
    const route = (window.location.hash.replace(/^#/, "") || "/");
    state.route = route.startsWith("/") ? route : "/" + route;
    renderNav();

    const app = document.getElementById("app");
    if (state.route === "/") app.innerHTML = homePage();
    else if (state.route === "/open") app.innerHTML = openPage();
    else if (state.route === "/upcoming") app.innerHTML = upcomingPage();
    else if (state.route === "/closed") app.innerHTML = closedPage();
    else if (state.route === "/listed") app.innerHTML = listedPage();
    else if (state.route === "/gmp") app.innerHTML = gmpPage();
    else if (state.route === "/performance") app.innerHTML = performancePage();
    else if (state.route === "/screener") app.innerHTML = screenerPage();
    else if (state.route.startsWith("/ipo/")) app.innerHTML = detailsPage(decodeURIComponent(state.route.slice(5)));
    else app.innerHTML = homePage();

    bindEvents();
  }

  window.addEventListener("hashchange", () => {
    state.lots = 1;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.addEventListener("DOMContentLoaded", () => {
    renderTicker();
    setupSearch();
    setupTheme();
    render();
  });
})();
