import "./App.css";
const competences = [
  {
    numero: "01",
    titre: "Frontend",
    description: "Création d'interfaces web modernes et responsives.",
    technologies: ["HTML5", "CSS3", "JavaScript", "React.js", "Vite"],
  },
  {
    numero: "02",
    titre: "Backend",
    description: "Développement de la logique et des fonctionnalités.",
    technologies: ["PHP", "Node.js", "Express.js", "API REST"],
  },
  {
    numero: "03",
    titre: "Bases de données",
    description: "Organisation, stockage et gestion des données.",
    technologies: ["MySQL", "PostgreSQL", "SQL", "PDO"],
  },
  {
    numero: "04",
    titre: "Programmation",
    description: "Pratique de plusieurs langages de programmation.",
    technologies: ["Python", "Java", "C"],
  },
  {
    numero: "05",
    titre: "Outils de développement",
    description: "Environnement de travail et tests des applications.",
    technologies: ["VS Code", "XAMPP", "Git", "GitHub", "Postman"],
  },
  {
    numero: "06",
    titre: "Conception",
    description: "Analyse et modélisation des systèmes d'information.",
    technologies: ["UML", "MERISE", "MCD", "MLD"],
  },
];
const projets = [
  {
    numero: "01",
    nom: "Gorée Express",
    categorie: "Réservation maritime",
    description:
      "Plateforme de réservation de tickets pour les traversées entre Dakar et l'île de Gorée. Le projet vise à simplifier les réservations et la gestion des billets.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    icone: "⚓",
  },
  {
    numero: "02",
    nom: "ASC Manager",
    categorie: "Gestion sportive",
    description:
      "Application de gestion d'une équipe de football et de son association : membres, joueurs, matchs, activités, recettes, dépenses, cotisations et reçus.",
    technologies: ["PHP", "MySQL", "XAMPP", "CSS"],
    icone: "⚽",
  },
  {
    numero: "03",
    nom: "SamaBillet",
    categorie: "Billetterie de bus",
    description:
      "Site de réservation de tickets de bus pour les trajets entre Dakar et les régions du Sénégal, avec génération de billets et de reçus de réservation.",
    technologies: ["PHP", "MySQL", "JavaScript", "XAMPP"],
    icone: "🚌",
  },
  {
    numero: "04",
    nom: "SamaRéservation",
    categorie: "Plateforme de réservation",
    description:
      "Concept de plateforme centralisant plusieurs solutions de réservation : Gorée Express pour les traversées vers Gorée, SamaVoyage pour les voyages maritimes et SamaBillet pour les trajets en bus.",
    technologies: ["PHP", "MySQL", "React", "Node.js"],
    icone: "✦",
  },
  {
    numero: "05",
    nom: "SamaVoyage",
    categorie: "Voyage maritime",
    description:
      "Site de réservation de tickets pour le trajet Dakar–Ziguinchor à bord du bateau Aline Sitoé Diatta, avec informations de réservation et génération de reçus.",
    technologies: ["PHP", "MySQL", "PDO", "XAMPP"],
    icone: "🚢",
  },
  {
    numero: "06",
    nom: "Gestion de restaurant",
    categorie: "Restauration",
    description:
      "Application de gestion des commandes et des reçus de restaurant, avec prise en compte de différents modes de paiement et suivi des opérations.",
    technologies: ["PHP", "MySQL", "JavaScript", "XAMPP"],
    icone: "🍽️",
  },
];
function TitreSection({ etiquette, titre, description }) {
  return (
    <div className="section-heading">
      <span className="section-eyebrow">{etiquette}</span>
      <h2>{titre}</h2>
      <p>{description}</p>
    </div>
  );
}
export default function App() {
  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <header className="navbar">
        <a className="logo" href="#accueil" aria-label="Accueil du portfolio">
          <span className="logo-mark">A</span>
          <span className="logo-text">
            Adja<span className="logo-accent">Dev.</span>
          </span>
        </a>
        <nav className="nav-links" aria-label="Navigation principale">
          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#competences">Compétences</a>
          <a href="#projets">Projets</a>
          <a className="nav-contact" href="#contact">
            Contact <span>↗</span>
          </a>
        </nav>
      </header>
      <main>
        {/* ACCUEIL */}
        <section className="hero" id="accueil">
          <div className="hero-content">
            <div className="hero-label">
              <span className="status-dot"></span>
              Portfolio de développeuse
            </div>
            <p className="hero-overline">BONJOUR ET BIENVENUE</p>
            <h1>
              Je transforme
              <br />
              les idées en
              <br />
              <span className="hero-highlight">solutions digitales.</span>
            </h1>
            <p className="hero-description">
              Étudiante en informatique et passionnée par le développement,
              je conçois des sites web et des applications pour répondre à des
              besoins concrets, avec un intérêt particulier pour les solutions
              utiles au Sénégal.
            </p>
            <div className="hero-actions">
              <a href="#projets" className="button button-primary">
                Découvrir mes projets <span>↗</span>
              </a>
              <a href="#apropos" className="button button-outline">
                Mon parcours
              </a>
            </div>
            <div className="hero-note">
              <span className="hero-note-line"></span>
              Apprendre, concevoir et donner vie aux idées.
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>
            <div className="visual-card">
              <div className="visual-card-top">
                <span className="window-dots">
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
                <span className="visual-card-label">MON UNIVERS</span>
              </div>
              <div className="visual-monogram">A</div>
              <p className="visual-name">Développement informatique</p>
              <p className="visual-subtitle">
                Web · Applications · Bases de données
              </p>
              <div className="visual-divider"></div>
              <div className="visual-footer">
                <span>Curiosité</span>
                <span>Créativité</span>
                <span>Persévérance</span>
              </div>
            </div>
            <div className="floating-badge badge-code">
              <span className="badge-icon">&lt;/&gt;</span>
              <span>
                <strong>Code</strong>
                <small>Créer & développer</small>
              </span>
            </div>
            <div className="floating-badge badge-web">
              <span className="badge-icon">✳</span>
              <span>
                <strong>Web</strong>
                <small>Des idées concrètes</small>
              </span>
            </div>
            <div className="visual-decoration decoration-one"></div>
            <div className="visual-decoration decoration-two"></div>
          </div>
        </section>
        {/* BANDEAU */}
        <div className="expertise-strip">
          <span>Développement web</span>
          <i>✦</i>
          <span>Applications de gestion</span>
          <i>✦</i>
          <span>Solutions numériques</span>
          <i>✦</i>
          <span>Bases de données</span>
        </div>
        {/* À PROPOS */}
        <section className="section about-section" id="apropos">
          <TitreSection
            etiquette="UN PEU DE MOI"
            titre="À propos de moi"
            description="Mon parcours, ma vision et ce qui me motive dans le développement informatique."
          />
          <div className="about-layout">
            <div className="about-main">
              <span className="about-number">01 / PROFIL</span>
              <h3>
                Concevoir des solutions
                <br />
                <span>qui ont du sens.</span>
              </h3>
              <p>
                Je suis étudiante en informatique et je m'intéresse à la
                conception et au développement d'applications web. J'aime
                transformer un besoin en une solution structurée, de la
                réflexion sur les fonctionnalités jusqu'à la réalisation de
                l'interface et à la gestion des données.
              </p>
              <p>
                À travers mes projets, j'explore différents domaines :
                réservation de transport, gestion sportive, billetterie et
                restauration. Mon objectif est de continuer à renforcer mes
                compétences et de créer des outils simples, utiles et adaptés
                aux besoins des utilisateurs.
              </p>
              <a
                className="text-link"
                href="https://github.com/adjacoumbalayef"
                target="_blank"
                rel="noreferrer"
              >
                Découvrir mon GitHub <span>↗</span>
              </a>
            </div>
            <div className="about-side">
              <article className="about-detail">
                <div className="detail-icon">⌘</div>
                <div>
                  <span>FORMATION</span>
                  <h4>Informatique</h4>
                  <p>Formation technique et pratique en développement.</p>
                </div>
              </article>
              <article className="about-detail">
                <div className="detail-icon">✧</div>
                <div>
                  <span>INTÉRÊTS</span>
                  <h4>Web & applications</h4>
                  <p>Interfaces, fonctionnalités et bases de données.</p>
                </div>
              </article>
              <article className="about-detail">
                <div className="detail-icon">◎</div>
                <div>
                  <span>OBJECTIF</span>
                  <h4>Progresser et innover</h4>
                  <p>Développer mes compétences grâce à des projets concrets.</p>
                </div>
              </article>
            </div>
          </div>
        </section>
        {/* COMPÉTENCES */}
        <section className="section skills-section" id="competences">
          <TitreSection
            etiquette="MON SAVOIR-FAIRE"
            titre="Compétences techniques"
            description="Les technologies et méthodes que j'utilise dans mes projets informatiques."
          />
          <div className="skills-grid">
            {competences.map((competence) => (
              <article className="skill-card" key={competence.numero}>
                <div className="skill-card-top">
                  <span className="skill-number">{competence.numero}</span>
                  <span className="skill-arrow">↗</span>
                </div>
                <h3>{competence.titre}</h3>
                <p>{competence.description}</p>
                <div className="skill-tags">
                  {competence.technologies.map((technologie) => (
                    <span className="skill-tag" key={technologie}>
                      {technologie}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        {/* PROJETS */}
        <section className="section projects-section" id="projets">
          <TitreSection
            etiquette="MES RÉALISATIONS"
            titre="Des projets concrets"
            description="Six projets autour de la réservation, du transport, de la gestion et des services numériques."
          />
          <div className="projects-intro">
            <div>
              <span className="projects-counter">06</span>
              <span className="projects-counter-label">
                projets présentés
              </span>
            </div>
            <span className="projects-note">
              Une approche orientée vers les besoins réels.
            </span>
          </div>
          <div className="projects-grid">
            {projets.map((projet) => (
              <article className="project-card" key={projet.numero}>
                <div className="project-top">
                  <span className="project-icon" aria-hidden="true">
                    {projet.icone}
                  </span>
                  <span className="project-number">{projet.numero}</span>
                </div>
                <span className="project-category">{projet.categorie}</span>
                <h3>{projet.nom}</h3>
                <p className="project-description">{projet.description}</p>
                <div className="project-technologies">
                  {projet.technologies.map((technologie) => (
                    <span key={technologie}>{technologie}</span>
                  ))}
                </div>
                <div className="project-bottom">
                  <span className="project-completed">
                    <i></i> Réalisé
                  </span>
                  <span className="project-symbol">✦</span>
                </div>
              </article>
            ))}
          </div>
          <div className="projects-footer">
            <p>
              Chaque projet représente une occasion de mettre en pratique mes
              connaissances et d'approfondir mes compétences.
            </p>
            <a
              href="https://github.com/adjacoumbalayef"
              target="_blank"
              rel="noreferrer"
              className="button button-dark"
            >
              <span className="github-icon">⌘</span>
              Visiter mon GitHub <span>↗</span>
            </a>
          </div>
        </section>
        {/* CONTACT */}
        <section className="contact-section" id="contact">
          <div className="contact-decoration contact-decoration-one"></div>
          <div className="contact-decoration contact-decoration-two"></div>
          <div className="contact-content">
            <span className="section-eyebrow contact-eyebrow">
              ET SI ON ÉCHANGEAIT ?
            </span>
            <h2>
              Une idée, un projet
              <br />
              ou une <span>opportunité ?</span>
            </h2>
            <p>
              Je serais ravie d'échanger autour du développement informatique,
              de nouveaux projets et d'opportunités pour apprendre et évoluer.
            </p>
            <a
              href="https://github.com/adjacoumbalayef"
              target="_blank"
              rel="noreferrer"
              className="button button-light"
            >
              Retrouver mes projets sur GitHub <span>↗</span>
            </a>
            <p className="contact-email-note">
              Pour ajouter ton adresse e-mail ou ton numéro de téléphone,
              complète les coordonnées avant de publier le portfolio.
            </p>
          </div>
        </section>
      </main>
      {/* PIED DE PAGE */}
      <footer className="footer">
        <a className="footer-brand" href="#accueil">
          Adja<span>Dev.</span>
        </a>
        <p>Portfolio de développement informatique.</p>
        <a
          href="https://github.com/adjacoumbalayef"
          target="_blank"
          rel="noreferrer"
          className="footer-github"
        >
          GitHub ↗
        </a>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} — Tous droits réservés.</span>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </div>
  );
}