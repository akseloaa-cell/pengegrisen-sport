import { useState } from "react";

const initialEvents = [
  {
    id: 1,
    sport: "Fotball",
    competition: "Premier League",
    home: "Arsenal",
    away: "Liverpool",
    time: "I morgen · 17:30",
    status: "Kommende",
    homeMark: "A",
    awayMark: "L",
    accent: "red"
  },
  {
    id: 2,
    sport: "Dart",
    competition: "World Darts Championship",
    home: "Luke Littler",
    away: "Michael van Gerwen",
    time: "I morgen · 20:15",
    status: "Kommende",
    homeMark: "LL",
    awayMark: "MVG",
    accent: "gold"
  },
  {
    id: 3,
    sport: "Fotball",
    competition: "La Liga",
    home: "Real Madrid",
    away: "Barcelona",
    time: "Lørdag · 21:00",
    status: "Kommende",
    homeMark: "R",
    awayMark: "B",
    accent: "blue"
  }
];

const navItems = [
  { id: "oversikt", label: "Oversikt", icon: "⌂" },
  { id: "sport", label: "Sport og kamper", icon: "◉" },
  { id: "prediksjoner", label: "Mine prediksjoner", icon: "◎" },
  { id: "statistikk", label: "Statistikk", icon: "▥" }
];

function App() {
  const [activePage, setActivePage] = useState("oversikt");
  const [activeSport, setActiveSport] = useState("Alle");
  const [predictions, setPredictions] = useState([]);

  const visibleEvents = initialEvents.filter(
    (event) => activeSport === "Alle" || event.sport === activeSport
  );

  function makePrediction(event, outcome) {
    setPredictions((current) => {
      const withoutOld = current.filter((prediction) => prediction.eventId !== event.id);
      return [...withoutOld, { eventId: event.id, outcome, eventName: event.home + " – " + event.away }];
    });
  }

  const pageTitle = navItems.find((item) => item.id === activePage)?.label ?? "Oversikt";

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActivePage("oversikt")}>
          <span className="brand-mark">P</span>
          <span className="brand-name">Pengegrisen<span>SPORT</span></span>
        </a>

        <div className="sidebar-label">MENY</div>
        <nav className="side-nav" aria-label="Hovedmeny">
          {navItems.map((item) => (
            <button
              className={activePage === item.id ? "nav-item active" : "nav-item"}
              key={item.id}
              onClick={() => setActivePage(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">PG</div>
            <div><strong>Sportsfan</strong><span>Demo-profil</span></div>
            <span className="more">···</span>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="mobile-brand">
            <span className="brand-mark">P</span>
            <strong>Pengegrisen <span>SPORT</span></strong>
          </div>
          <div className="breadcrumb">PENGEGRISEN SPORT <span>/</span> {pageTitle.toUpperCase()}</div>
          <div className="topbar-right">
            <span className="demo-pill"><i /> DEMO-VISNING</span>
            <button className="profile-button" aria-label="Profil">PG</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> SPORTSOVERSIKT</div>
              <h1>{activePage === "oversikt" ? "Full kontroll på sporten." : pageTitle + "."}</h1>
              <p className="muted">Følg kampene, utforsk tallene og test hvor gode sportsanalysene dine er.</p>
            </div>
            <div className="date-chip"><span>◷</span> Sesongoversikt · Demo</div>
          </section>

          <section className="balance-feature" aria-label="Din virtuelle saldo">
            <div className="balance-copy">
              <div className="balance-kicker"><span className="balance-symbol">P</span> DIN SPILLVALUTA</div>
              <div className="balance-number">0 <span>PG-poeng</span></div>
              <p>Dette er din virtuelle saldo. Du samler poeng gjennom spillet – helt uten innskudd eller innsats.</p>
            </div>
            <div className="balance-side">
              <span className="balance-side-label">BARE I SPILLET</span>
              <strong>Ingen pengeverdi</strong>
              <span>Poeng trekkes aldri fra når du bommer på en prediksjon.</span>
            </div>
          </section>

          <section className="stats-grid" aria-label="Din oversikt">
            <article className="stat-card">
              <div className="stat-top"><span>AKTIVE PREDIKSJONER</span><span className="stat-icon">◎</span></div>
              <div className="stat-value">{predictions.length}<small> stk.</small></div>
              <div className="stat-foot">Dine lagrede tips</div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>TREFFSIKKERHET</span><span className="stat-icon">↗</span></div>
              <div className="stat-value">—<small> %</small></div>
              <div className="stat-foot">Vises når kamper er avgjort</div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>RANGERINGSPOENG</span><span className="stat-icon">✳</span></div>
              <div className="stat-value">0<small> XP</small></div>
              <div className="stat-foot">Poeng for gode prediksjoner</div>
            </article>
            <article className="stat-card">
              <div className="stat-top"><span>KAMPER Å FØLGE</span><span className="stat-icon">▣</span></div>
              <div className="stat-value">{initialEvents.length}<small> stk.</small></div>
              <div className="stat-foot">Eksempeldata i denne demoen</div>
            </article>
          </section>

          <section className="section-heading">
            <div>
              <div className="eyebrow">PÅ KALENDEREN</div>
              <h2>Kommende kamper</h2>
            </div>
            <button className="text-button" onClick={() => setActivePage("sport")}>Se alle kamper <span>→</span></button>
          </section>

          <div className="filter-row" role="group" aria-label="Filtrer sport">
            {["Alle", "Fotball", "Dart"].map((sport) => (
              <button
                key={sport}
                className={activeSport === sport ? "filter-chip selected" : "filter-chip"}
                onClick={() => setActiveSport(sport)}
              >
                {sport}
              </button>
            ))}
          </div>

          <section className="event-list">
            {visibleEvents.map((event) => {
              const selected = predictions.find((prediction) => prediction.eventId === event.id);
              return (
                <article className="event-card" key={event.id}>
                  <div className="event-meta">
                    <span className={"sport-dot " + event.accent} />
                    <span>{event.sport}</span><span className="meta-separator">·</span><span>{event.competition}</span>
                    <span className="event-status">{event.status}</span>
                  </div>
                  <div className="event-main">
                    <div className="team">
                      <div className={"team-mark " + event.accent}>{event.homeMark}</div>
                      <strong>{event.home}</strong>
                    </div>
                    <div className="versus"><span>VS</span><small>{event.time}</small></div>
                    <div className="team away">
                      <div className={"team-mark " + event.accent}>{event.awayMark}</div>
                      <strong>{event.away}</strong>
                    </div>
                    <div className="event-actions">
                      <span className="prediction-label">Hvem vinner?</span>
                      <div className="prediction-buttons">
                        <button className={selected?.outcome === "Hjemme" ? "pick selected-pick" : "pick"} onClick={() => makePrediction(event, "Hjemme")}>H</button>
                        <button className={selected?.outcome === "Uavgjort" ? "pick selected-pick" : "pick"} onClick={() => makePrediction(event, "Uavgjort")}>U</button>
                        <button className={selected?.outcome === "Borte" ? "pick selected-pick" : "pick"} onClick={() => makePrediction(event, "Borte")}>B</button>
                      </div>
                    </div>
                  </div>
                  <div className="event-bottom">
                    <span>{selected ? "Din prediksjon: " + selected.outcome : "Velg et utfall for å lagre en prediksjon"}</span>
                    <span className="demo-note">Eksempeldata · Ikke live</span>
                  </div>
                </article>
              );
            })}
          </section>

          <section className="lower-grid">
            <article className="panel">
              <div className="panel-heading"><div><div className="eyebrow">DIN AKTIVITET</div><h3>Siste prediksjoner</h3></div><span className="panel-icon">◎</span></div>
              {predictions.length === 0 ? (
                <p className="empty-state">Du har ikke lagret noen prediksjoner ennå. Velg H, U eller B på en kamp for å prøve.</p>
              ) : (
                <div className="prediction-list">
                  {predictions.map((prediction) => (
                    <div className="prediction-row" key={prediction.eventId}>
                      <span>{prediction.eventName}</span><strong>{prediction.outcome}</strong>
                    </div>
                  ))}
                </div>
              )}
            </article>
            <article className="panel insight-panel">
              <div className="eyebrow">PÅ VEI</div>
              <h3>Mer sport. Mer innsikt.</h3>
              <p>Vi bygger videre med live resultater, spillerstatistikk, dartturneringer og personlige analyser.</p>
              <div className="coming-tags"><span>LIVE-DATA</span><span>DART</span><span>FOTBALL</span></div>
            </article>
          </section>

          <footer className="footer-note">Pengegrisen Sport <span>·</span> Tidlig utviklingsversjon <span>·</span> Kampene over er kun eksempeldata.</footer>
        </div>
      </main>

      <nav className="mobile-nav" aria-label="Mobilmeny">
        {navItems.map((item) => (
          <button key={item.id} className={activePage === item.id ? "mobile-nav-item active" : "mobile-nav-item"} onClick={() => setActivePage(item.id)}>
            <span>{item.icon}</span><small>{item.label === "Sport og kamper" ? "Kamper" : item.label === "Mine prediksjoner" ? "Mine tips" : item.label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
