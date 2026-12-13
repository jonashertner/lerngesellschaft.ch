/* ==========================================================================
   lerngesellschaft.ch/praxis: Calm Editorial Application
   ========================================================================== */

(function () {
  const CONTACT_EMAIL = "info@lerngesellschaft.ch";

  const state = {
    route: "home",
    tab: "alle",
    query: "",
    showPlanned: false,
    parentLang: "de"
  };

  const appEl = document.getElementById("app");
  const toastEl = document.getElementById("toast");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  const SVG_RIGHT = `<svg class="ico-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6H10M6.75 2.75L10 6L6.75 9.25" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const SVG_LEFT = `<svg class="ico-arrow" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M10 6H2M5.25 2.75L2 6L5.25 9.25" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const SVG_UP_RIGHT = `<svg class="ico-arrow" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 9L9 3M4.5 3H9V7.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const SVG_DOWN = `<svg class="ico-arrow" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 2V10M2.75 6.75L6 10L9.25 6.75" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const SVG_UP = `<svg class="ico-arrow" width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 10V2M2.75 5.25L6 2L9.25 5.25" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildMailto(subject, body) {
    const params = [];
    if (subject) params.push("subject=" + encodeURIComponent(subject));
    if (body) params.push("body=" + encodeURIComponent(body));
    return `mailto:${CONTACT_EMAIL}${params.length ? "?" + params.join("&") : ""}`;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  function go(hash) {
    window.location.hash = hash;
  }

  function parseRoute() {
    return (window.location.hash || "#home").replace(/^#/, "") || "home";
  }

  function matchesTab(item) {
    if (state.tab === "alle") return true;
    return item.audience === state.tab;
  }

  function matchesQuery(item) {
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.id.toLowerCase().includes(q) ||
      item.title.toLowerCase().includes(q) ||
      item.situation.toLowerCase().includes(q) ||
      item.cat.toLowerCase().includes(q) ||
      item.grade.toLowerCase().includes(q)
    );
  }

  function audienceTag(item) {
    if (item.audience === "hintergrund") return "Hintergrund";
    if (item.audience === "schulleitungen") return "Schulleitungen";
    if (item.audience === "eltern") return "Eltern · 8 Sprachen";
    return (item.cat === "lesen" ? "Lesen · " : "Rechnen · ") + item.grade;
  }

  function renderReferences(summary, refs, metaLine) {
    return `
      <section class="references-block">
        <p class="section-kicker">Hintergrund &amp; Weiterlesen</p>
        <h2>Worauf sich dieser Beitrag stützt</h2>
        ${summary ? `<p class="references-intro">${esc(summary)}</p>` : ""}
        <ul class="ref-list">
          ${refs
            .map(
              (r) => `
            <li class="ref-item">
              <div>
                <div class="ref-author">${esc(r.author)}</div>
                <div class="ref-desc">${esc(r.desc)}</div>
              </div>
              <a class="ref-link" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.urlLabel)} ${SVG_UP_RIGHT}</a>
            </li>
          `
            )
            .join("")}
        </ul>
        ${metaLine ? `<p class="ref-meta">${esc(metaLine)}</p>` : ""}
      </section>
    `;
  }

  /* ---------------- HOME ---------------- */
  function renderHome() {
    const visible = PRAXIS_DATA.catalog.filter((i) => matchesTab(i) && matchesQuery(i));
    const readyItems = visible.filter((i) => i.live);
    const plannedItems = visible.filter((i) => !i.live);
    const isSearching = state.query.trim().length > 0;

    appEl.innerHTML = `
      <section class="hero">
        <div class="wrap">
          <h1>Was im Schulzimmer<br/>hilft.</h1>
          <p class="hero-lead">
            Konkrete Anleitungen für Lesen, Rechnen und ruhigen Unterricht in der Primarschule.
            Einfach gehalten, an der aktuellen Lernforschung ausgerichtet und frei nutzbar.
          </p>

          <div class="search-block">
            <div class="search-field-wrap">
              <input
                type="search"
                id="search-input"
                class="search-field"
                placeholder="Wonach suchst du? z. B. Fingerzählen, 47/74, Vorlesen, Ruhe ..."
                value="${esc(state.query)}"
                autocomplete="off"
              />
              ${state.query ? `<button class="search-reset" id="search-reset" type="button">Leeren</button>` : ""}
            </div>
            <div class="search-hints">
              <button type="button" data-hint-route="karte/R-03">Fingerzählen</button>
              <button type="button" data-hint-route="karte/S-01">30-Min.-Förderzeit</button>
              <button type="button" data-hint-route="karte/E-01">Vorlesen daheim</button>
              <button type="button" data-hint-route="mythen/M-01">Selbstorganisiertes Lernen</button>
            </div>
          </div>

          <div class="tabs" role="tablist">
            ${[
              ["alle", "Alle"],
              ["lehrpersonen", "Lehrpersonen"],
              ["schulleitungen", "Schulleitungen"],
              ["eltern", "Eltern"],
              ["hintergrund", "Hintergrund"]
            ]
              .map(
                ([key, label]) =>
                  `<button type="button" class="tab-btn ${state.tab === key ? "active" : ""}" data-tab="${key}">${label}</button>`
              )
              .join("")}
          </div>

          ${
            readyItems.length
              ? `
            <ol class="entry-list">
              ${readyItems
                .map(
                  (item, idx) => `
                <li class="entry-row clickable" data-open="${item.route}">
                  <span class="entry-num">0${idx + 1}</span>
                  <div>
                    <h2 class="entry-title">${esc(item.title)}</h2>
                    <p class="entry-desc">${esc(item.situation)}</p>
                  </div>
                  <span class="entry-right">
                    <span>${esc(audienceTag(item))}</span>
                    <span class="entry-arrow">${SVG_RIGHT}</span>
                  </span>
                </li>
              `
                )
                .join("")}
            </ol>
          `
              : !plannedItems.length
              ? `<p style="padding:36px 0;color:var(--ink-muted);">Kein Eintrag für «${esc(state.query)}» gefunden.</p>`
              : ""
          }

          ${
            plannedItems.length
              ? `
            <div class="planned-section">
              <button type="button" class="planned-toggle" id="toggle-planned">
                <span>Weitere Themen in Vorbereitung (${plannedItems.length})</span>
                <span>${state.showPlanned || isSearching ? `Zuklappen ${SVG_UP}` : `Anzeigen ${SVG_DOWN}`}</span>
              </button>
              ${
                state.showPlanned || isSearching
                  ? `
                <ol class="entry-list">
                  ${plannedItems
                    .map(
                      (item) => `
                    <li class="planned-row">
                      <span class="entry-num">${item.id}</span>
                      <div>
                        <div class="entry-title">${esc(item.title)}</div>
                        <p class="entry-desc">${esc(item.situation)}</p>
                      </div>
                      <span class="entry-right">${esc(audienceTag(item))}</span>
                    </li>
                  `
                    )
                    .join("")}
                </ol>
              `
                  : ""
              }
            </div>
          `
              : ""
          }

          <div class="action-strip">
            <div class="action-item">
              <h3>Pilotschule werden</h3>
              <p>Für Schulleitungen in der Schweiz, die täglich 30 ruhige Minuten fürs Grundlegende erproben möchten.</p>
              <button type="button" class="text-cta" data-modal="pilot">Interesse melden ${SVG_RIGHT}</button>
            </div>
            <div class="action-item">
              <h3>Als Coach mitwirken</h3>
              <p>Pensionierte und Studierende begleiten zwei Vormittage pro Woche dieselben Kinder beim Lesen und Rechnen.</p>
              <button type="button" class="text-cta" data-modal="coach">Vormerken ${SVG_RIGHT}</button>
            </div>
            <div class="action-item">
              <h3>Monatlicher Brief</h3>
              <p>Einmal im Monat zwei neue Beiträge und ein ehrlicher Einblick aus einem Schweizer Schulhaus.</p>
              <button type="button" class="text-cta" data-modal="digest">Eintragen ${SVG_RIGHT}</button>
            </div>
          </div>
        </div>
      </section>
    `;

    bindHome();
  }

  function bindHome() {
    const inp = document.getElementById("search-input");
    if (inp) {
      inp.addEventListener("input", (e) => {
        state.query = e.target.value;
        const pos = e.target.selectionStart;
        renderHome();
        const el = document.getElementById("search-input");
        if (el) {
          el.focus();
          el.setSelectionRange(pos, pos);
        }
      });
    }

    document.getElementById("search-reset")?.addEventListener("click", () => {
      state.query = "";
      renderHome();
    });

    document.querySelectorAll("[data-hint-route]").forEach((btn) => {
      btn.addEventListener("click", () => go("#" + btn.dataset.hintRoute));
    });

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tab = btn.dataset.tab;
        renderHome();
      });
    });

    document.getElementById("toggle-planned")?.addEventListener("click", () => {
      state.showPlanned = !state.showPlanned;
      renderHome();
    });

    bindShared();
  }

  /* ---------------- PRAXIS-KARTE ---------------- */
  function renderCard(cardId) {
    const card = PRAXIS_DATA.fullCards[cardId];
    if (!card) {
      go("#home");
      return;
    }

    const isMulti = Boolean(card.multilingual);
    const langObj = isMulti ? card.languages[state.parentLang] || card.languages.de : null;

    const title = isMulti ? langObj.title : card.title;
    const lead = isMulti ? langObj.lead : card.lead;
    const steps = isMulti
      ? langObj.steps.map((s, i) => ({ ...s, svg: card.stepSvgs[i] }))
      : card.steps;
    const antipatterns = isMulti ? langObj.antipatterns : card.antipatterns;
    const antiHeading = isMulti ? langObj.antiTitle : "Worauf achten";

    appEl.innerHTML = `
      <article class="article-shell">
        <div class="wrap-read">
          <div class="print-head">
            <span>lerngesellschaft.ch/praxis · ${card.id}</span>
            <span>Lerngesellschaft · Frei nutzbar (CC BY-SA 4.0)</span>
          </div>

          <div class="article-bar">
            <button type="button" data-open="home">${SVG_LEFT} Übersicht</button>
            <div class="article-actions">
              <button type="button" id="btn-copy">Link kopieren</button>
              <button type="button" id="btn-print">Als A4 drucken</button>
            </div>
          </div>

          ${
            isMulti
              ? `
            <nav class="inline-langs" aria-label="Sprache dieser Eltern-Karte">
              ${Object.entries(card.languages)
                .map(
                  ([code, obj]) =>
                    `<button type="button" class="${state.parentLang === code ? "active" : ""}" data-plang="${code}">${obj.label}</button>`
                )
                .join("")}
            </nav>
          `
              : ""
          }

          <div class="meta-line">
            <span class="accent">${card.id}</span> · ${esc(card.audienceLabel)} · ${esc(card.grade)} · ${esc(card.time)} · ${esc(card.analog)}
          </div>

          <h1 class="article-title">${esc(title)}</h1>
          <p class="article-lead">${esc(lead)}</p>

          <figure class="classroom-quote">
            <blockquote>${esc(card.quote)}</blockquote>
            <figcaption>${esc(card.quoteSource)}</figcaption>
          </figure>

          <p class="section-kicker">Fünf Schritte</p>
          <div class="step-list">
            ${steps
              .map(
                (s) => `
              <div class="step-row">
                <span class="step-index">${s.num}</span>
                <div class="step-copy">
                  <h3>${esc(s.title)}</h3>
                  <p>${esc(s.text)}</p>
                </div>
                <div class="step-drawing">${s.svg}</div>
              </div>
            `
              )
              .join("")}
          </div>

          ${
            card.timetableHtml
              ? `
            <section class="editorial-block">
              <p class="section-kicker">Wochenrhythmus</p>
              <h2>Beispiel für einen ruhigen Stundenplan</h2>
              ${card.timetableHtml}
            </section>
          `
              : ""
          }

          ${
            isMulti
              ? `
            <section class="editorial-block">
              <p class="section-kicker">Gesprächseinstiege</p>
              <h2>${esc(langObj.promptsTitle)}</h2>
              <ul class="prompt-quotes">
                ${langObj.prompts.map((p) => `<li>${esc(p)}</li>`).join("")}
              </ul>
            </section>
          `
              : ""
          }

          <section class="notes-split">
            <div>
              <h2>${esc(antiHeading)}</h2>
              ${antipatterns
                .map(
                  (a) => `
                <div class="note-item">
                  <strong>${esc(a.bad)}</strong>
                  ${esc(a.fix)}
                </div>
              `
                )
                .join("")}
            </div>
            <div class="no-print">
              <h2>Drucken &amp; Verwandtes</h2>
              <ul class="material-links">
                ${card.relatedActions
                  .map(
                    (act, idx) => `
                  <li>
                    ${
                      act.type === "external"
                        ? `<a href="${esc(act.url)}" target="_blank" rel="noopener noreferrer" style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:0.92rem;">
                             <span>${esc(act.label)}<span class="material-sub">${esc(act.sub)}</span></span>
                             <span style="color:var(--ochre);font-family:var(--font-mono);font-size:0.8rem;">${SVG_UP_RIGHT}</span>
                           </a>`
                        : `<button type="button" data-rel-act="${idx}">
                             <span>${esc(act.label)}<span class="material-sub">${esc(act.sub)}</span></span>
                             <span>${SVG_RIGHT}</span>
                           </button>`
                    }
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>
          </section>

          ${renderReferences(
            card.scienceSummary,
            card.references,
            `${card.curriculum} · ${card.reviewDate}`
          )}

          <div class="feedback-line no-print">
            <span>Erfahrung aus dem Schulzimmer oder Hinweis zu dieser Anleitung?</span>
            <div class="feedback-options">
              <a href="${esc(buildMailto(`Praxis ${card.id}: Hat geholfen`, `Rückmeldung zu ${card.id} (${title}):\n\n`))}">Hat geholfen</a>
              <a href="${esc(buildMailto(`Praxis ${card.id}: Verbesserungsvorschlag`, `Vorschlag zu ${card.id} (${title}):\n\n`))}">Vorschlag senden</a>
            </div>
          </div>
        </div>
      </article>
    `;

    document.getElementById("btn-print")?.addEventListener("click", () => window.print());
    document.getElementById("btn-copy")?.addEventListener("click", () => {
      const url = `https://lerngesellschaft.ch/praxis/#karte/${card.id}`;
      if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
      showToast("Link kopiert.");
    });

    document.querySelectorAll("[data-plang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.parentLang = btn.dataset.plang;
        renderCard(card.id);
      });
    });

    document.querySelectorAll("[data-rel-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = card.relatedActions[Number(btn.dataset.relAct)];
        if (act.type === "print") window.print();
        else if (act.type === "route") go("#" + act.route);
      });
    });

    bindShared();
  }

  /* ---------------- HINTERGRUND ESSAY ---------------- */
  function renderMyth(mythId) {
    const myth = PRAXIS_DATA.mythChecks[mythId];
    if (!myth) {
      go("#home");
      return;
    }

    appEl.innerHTML = `
      <article class="article-shell">
        <div class="wrap-read">
          <div class="print-head">
            <span>lerngesellschaft.ch/praxis · Hintergrund ${myth.id}</span>
            <span>Lerngesellschaft · Frei nutzbar (CC BY-SA 4.0)</span>
          </div>

          <div class="article-bar">
            <button type="button" data-open="home">${SVG_LEFT} Übersicht</button>
            <div class="article-actions">
              <button type="button" id="btn-copy-myth">Link kopieren</button>
              <button type="button" id="btn-print-myth">Als A4 drucken</button>
            </div>
          </div>

          <div class="meta-line">
            <span class="accent">${myth.id}</span> · Hintergrund · ${esc(myth.readTime)} · ${esc(myth.reviewDate)}
          </div>

          <h1 class="article-title">${esc(myth.title)}</h1>
          <p class="article-lead">${esc(myth.subtitle)}</p>

          <div class="essay-lead-rule">
            ${esc(myth.verdict)}
          </div>

          <div class="stage-diagram">
            <p class="section-kicker">Stufen nach Alter</p>
            ${myth.diagramSvg}
          </div>

          <section class="essay-section">
            <p class="section-kicker">Drei Sichtweisen</p>
            <ol class="entry-list" style="border-top:1px solid var(--line);">
              ${myth.camps
                .map(
                  (c, idx) => `
                <li class="entry-row" style="grid-template-columns:44px 1fr;">
                  <span class="entry-num">0${idx + 1}</span>
                  <div>
                    <h2 class="entry-title" style="font-size:1.18rem;">${esc(c.title)}</h2>
                    <p class="entry-desc" style="max-width:none;">${esc(c.body)}</p>
                  </div>
                </li>
              `
                )
                .join("")}
            </ol>
          </section>

          <section class="essay-section">
            <p class="section-kicker">Was die Forschung zeigt</p>
            ${myth.sciencePoints
              .map(
                (sp) => `
              <h2>${esc(sp.heading)}</h2>
              <p>${esc(sp.text)}</p>
            `
              )
              .join("")}
          </section>

          ${renderReferences("", myth.references, myth.reviewDate)}

          <section class="editorial-block no-print" style="border-top:none;padding-top:0;">
            <p class="section-kicker">Konkrete Anleitungen dazu</p>
            <ol class="entry-list" style="border-top:1px solid var(--line);">
              ${myth.relatedIds
                .map((rid) => {
                  const c = PRAXIS_DATA.fullCards[rid];
                  const t = c.multilingual ? c.languages.de.title : c.title;
                  return `
                    <li class="entry-row clickable" data-open="karte/${c.id}">
                      <span class="entry-num">${c.id}</span>
                      <div><div class="entry-title" style="font-size:1.15rem;margin:0;">${esc(t)}</div></div>
                      <span class="entry-right"><span>${esc(c.audienceLabel)}</span><span class="entry-arrow">${SVG_RIGHT}</span></span>
                    </li>`;
                })
                .join("")}
            </ol>
          </section>
        </div>
      </article>
    `;

    document.getElementById("btn-print-myth")?.addEventListener("click", () => window.print());
    document.getElementById("btn-copy-myth")?.addEventListener("click", () => {
      const url = `https://lerngesellschaft.ch/praxis/#mythen/${myth.id}`;
      if (navigator.clipboard) navigator.clipboard.writeText(url).catch(() => {});
      showToast("Link kopiert.");
    });
    bindShared();
  }

  /* ---------------- MODAL (HONEST MAILTO PREFILL) ---------------- */
  function openModal(kind) {
    const cfg = {
      pilot: {
        title: "Als Pilotschule melden",
        subject: "Praxis: Interesse als Pilotschule",
        intro: "Für Schulleitungen in der Schweiz. Beim Absenden öffnet sich dein E-Mail-Programm mit den ausgefüllten Angaben an info@lerngesellschaft.ch.",
        fields: `
          <div><label for="f-school">Schule &amp; Kanton</label><input id="f-school" name="Schule und Kanton" required placeholder="Primarschule ..." /></div>
          <div><label for="f-name">Name</label><input id="f-name" name="Name" required placeholder="Vorname Nachname" /></div>
          <div><label for="f-mail">E-Mail</label><input id="f-mail" name="E-Mail" type="email" required placeholder="name@schule.ch" /></div>`
      },
      coach: {
        title: "Als Coach mitwirken",
        subject: "Praxis: Interesse als Coach",
        intro: "Zwei Vormittage pro Woche mit denselben 3 bis 6 Kindern, inkl. kompakter Einführung. Beim Absenden öffnet sich dein E-Mail-Programm an info@lerngesellschaft.ch.",
        fields: `
          <div><label for="f-cname">Name</label><input id="f-cname" name="Name" required placeholder="Vorname Nachname" /></div>
          <div><label for="f-region">Region</label><select id="f-region" name="Region"><option>Basel / Nordwestschweiz</option><option>Zürich</option><option>Romandie</option><option>Andere Region</option></select></div>
          <div><label for="f-cmail">E-Mail</label><input id="f-cmail" name="E-Mail" type="email" required placeholder="name@beispiel.ch" /></div>`
      },
      digest: {
        title: "Monatlicher Brief",
        subject: "Praxis: Monatlicher Brief",
        intro: "Einmal im Monat zwei neue Beiträge und ein Einblick aus einem Schweizer Schulhaus. Beim Absenden öffnet sich dein E-Mail-Programm an info@lerngesellschaft.ch.",
        fields: `
          <div><label for="f-role">Rolle</label><select id="f-role" name="Rolle"><option>Lehrperson</option><option>Schulleitung</option><option>Elternteil</option><option>Bildung / Stiftung</option></select></div>
          <div><label for="f-dmail">E-Mail</label><input id="f-dmail" name="E-Mail" type="email" required placeholder="name@beispiel.ch" /></div>`
      }
    }[kind];

    modalTitle.textContent = cfg.title;
    modalBody.innerHTML = `
      <p style="margin:0;font-size:0.92rem;color:var(--ink-soft);">${cfg.intro}</p>
      <form class="clean-form" id="modal-form">
        ${cfg.fields}
        <button type="submit" class="submit-link">E-Mail vorbereiten ${SVG_RIGHT}</button>
      </form>
      <p class="modal-direct">Direkt per E-Mail: <a href="${esc(buildMailto(cfg.subject, ""))}">${CONTACT_EMAIL}</a></p>
    `;
    modalBackdrop.classList.remove("hidden");
    document.getElementById("modal-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const lines = [];
      for (const [k, v] of fd.entries()) {
        lines.push(`${k}: ${String(v).trim()}`);
      }
      const mailUrl = buildMailto(cfg.subject, lines.join("\n") + "\n");
      window.location.href = mailUrl;
      modalBackdrop.classList.add("hidden");
      showToast("E-Mail-Entwurf im Mailprogramm geöffnet.");
    });
  }

  function bindShared() {
    document.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => go("#" + el.dataset.open));
    });
    document.querySelectorAll("[data-modal]").forEach((el) => {
      el.addEventListener("click", () => openModal(el.dataset.modal));
    });
  }

  function updateHeaderHighlight(route) {
    document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
      const k = btn.dataset.navTab;
      const active =
        (route === "home" && state.tab === k) ||
        (route === "karte/R-03" && k === "lehrpersonen") ||
        (route === "karte/S-01" && k === "schulleitungen") ||
        (route === "karte/E-01" && k === "eltern") ||
        (route.startsWith("mythen") && k === "hintergrund");
      btn.classList.toggle("active", active);
    });
  }

  function render() {
    const r = parseRoute();
    state.route = r;
    updateHeaderHighlight(r);

    if (r.startsWith("karte/")) renderCard(r.replace("karte/", ""));
    else if (r.startsWith("mythen/")) renderMyth(r.replace("mythen/", ""));
    else renderHome();

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.getElementById("brand-home")?.addEventListener("click", (e) => {
    e.preventDefault();
    state.tab = "alle";
    state.query = "";
    if (parseRoute() !== "home") {
      go("#home");
    } else {
      render();
    }
  });

  document.querySelectorAll("[data-nav-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.navTab;
      state.query = "";
      if (parseRoute() !== "home") {
        go("#home");
      } else {
        render();
      }
    });
  });

  document.getElementById("modal-close")?.addEventListener("click", () =>
    modalBackdrop.classList.add("hidden")
  );
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) modalBackdrop.classList.add("hidden");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modalBackdrop.classList.add("hidden");
  });

  window.addEventListener("hashchange", render);
  render();
})();
