import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Code2,
  Coffee,
  Database,
  Gamepad2,
  GitBranch,
  Github,
  GraduationCap,
  Heart,
  Menu,
  Monitor,
  Pill,
  Terminal,
  X,
} from "lucide-react";
import { portfolio, projects } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kilvy Emanuel — Portfólio de desenvolvimento" },
      {
        name: "description",
        content:
          "Projetos, tecnologias e aprendizado de Kilvy Emanuel, estudante de Ciência da Computação na Universidade Federal de Sergipe.",
      },
      { property: "og:title", content: "Kilvy Emanuel — Portfólio" },
      {
        property: "og:description",
        content:
          "Transformando curiosidade em código. Conheça meus projetos e minha jornada no desenvolvimento.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const projectVisuals: Record<string, { icon: typeof Code2; label: string; code: string }> = {
  "api-biblioteca": {
    icon: BookOpen,
    label: "BACKEND / REST API",
    code: "GET /api/livros → 200 OK",
  },
  "crud-engdados-mongodb": {
    icon: Database,
    label: "DADOS / CRUD",
    code: "db.collection.find()",
  },
  "crud-medicamentos": {
    icon: Pill,
    label: "WEB / JAVASCRIPT",
    code: "const cuidado = true;",
  },
  allstocker: {
    icon: Boxes,
    label: "JAVA / PROJETO",
    code: "public class Projeto { }",
  },
  condominio: {
    icon: GraduationCap,
    label: "JAVA / PROJETO",
    code: "public class Projeto { }",
  },
  portfolio: {
    icon: Code2,
    label: "FRONTEND / WEB",
    code: "<KilvyEmanuel />",
  },
};

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const github = "https://github.com/kilvyemanuel";
  const navigation = [
    { name: "Sobre", href: "#sobre" },
    { name: "Tecnologias", href: "#tecnologias" },
    { name: "Projetos", href: "#projetos" },
  ];
  return (
    <div className="portfolio-page" id="inicio">
      {ready && <span hidden data-testid="portfolio-ready" />}
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header wrap">
        <a href="#inicio" className="wordmark" aria-label="Kilvy Emanuel, início">
          <span className="text-primary">&lt;</span>kilvy
          <span className="text-primary"> /&gt;</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.name} href={item.href}>
              {item.name}
            </a>
          ))}
        </nav>
        <a href={github} target="_blank" rel="noreferrer" className="header-github">
          <Github size={17} /> GitHub <ArrowUpRight size={15} />
        </a>
        <button
          className="mobile-toggle"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      {menuOpen && (
        <nav id="mobile-navigation" className="mobile-nav wrap" aria-label="Navegação móvel">
          {navigation.map((item) => (
            <a key={item.name} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.name}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </nav>
      )}

      <main id="conteudo">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> ESTUDANTE. DESENVOLVEDOR. CURIOSO.
            </div>
            <p className="hello">Olá, mundo. Eu sou o</p>
            <h1 id="hero-title">
              Kilvy
              <br />
              <span>
                Emanuel<span className="name-dot">.</span>
              </span>
            </h1>
            <p className="hero-description">
              Transformando <strong>curiosidade em código.</strong>
              <br />
              Estudante de Ciência da Computação e desenvolvedor em constante evolução.
            </p>
            <div className="hero-actions">
              <a href="#projetos" className="button-primary">
                Explorar projetos <ArrowUpRight size={18} />
              </a>
              <a href={github} target="_blank" rel="noreferrer" className="button-secondary">
                <Github size={19} /> Meu GitHub
              </a>
            </div>
            <div className="hero-location">
              <GraduationCap size={17} /> Universidade Federal de Sergipe
            </div>
          </div>
          <div className="hero-art" aria-label="Apresentação em formato de código">
            <div className="code-orbit orbit-one" />
            <div className="code-orbit orbit-two" />
            <span className="floating-label label-react">
              <Code2 size={16} /> React
            </span>
            <div className="code-window">
              <div className="window-bar">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>
                <span>kilvy.ts</span>
                <Code2 size={15} />
              </div>
              <div className="code-content">
                <div className="code-line">
                  <em>01</em>
                  <span className="syntax-comment">// Um pouco sobre mim</span>
                </div>
                <div className="code-line">
                  <em>02</em>
                  <span>
                    <b>const</b> desenvolvedor = {"{"}
                  </span>
                </div>
                <div className="code-line">
                  <em>03</em>
                  <span>
                    {"\u3000"}nome: <strong>'Kilvy Emanuel'</strong>,
                  </span>
                </div>
                <div className="code-line">
                  <em>04</em>
                  <span>
                    {"\u3000"}área: <strong>'Ciência da Computação'</strong>,
                  </span>
                </div>
                <div className="code-line">
                  <em>05</em>
                  <span>{"\u3000"}paixões: [</span>
                </div>
                <div className="code-line">
                  <em>06</em>
                  <span>
                    {"\u3000"}
                    {"\u3000"}
                    <strong>'tecnologia'</strong>, <strong>'games'</strong>,
                  </span>
                </div>
                <div className="code-line">
                  <em>07</em>
                  <span>
                    {"\u3000"}
                    {"\u3000"}
                    <strong>'filmes de super-heróis'</strong>
                  </span>
                </div>
                <div className="code-line">
                  <em>08</em>
                  <span>{"\u3000"}],</span>
                </div>
                <div className="code-line">
                  <em>09</em>
                  <span>
                    {"\u3000"}aprendendo: <b>true</b>
                  </span>
                </div>
                <div className="code-line">
                  <em>10</em>
                  <span>{"};"}</span>
                </div>
                <div className="code-line">
                  <em>11</em>
                  <span />
                </div>
                <div className="code-line">
                  <em>12</em>
                  <span>
                    <b>while</b> (curiosidade) {"{"}
                  </span>
                </div>
                <div className="code-line">
                  <em>13</em>
                  <span>{"\u3000"}aprender(); construir();</span>
                </div>
                <div className="code-line">
                  <em>14</em>
                  <span>{"}"}</span>
                </div>
              </div>
              <div className="window-footer">
                <span>
                  <GitBranch size={12} /> main
                </span>
                <span>
                  TypeScript <span className="text-primary">✓</span>
                </span>
              </div>
            </div>
            <span className="floating-label label-java">
              <Coffee size={16} /> Java
            </span>
            <span className="art-caption">
              <span className="status-dot" /> sempre aprendendo, sempre construindo
            </span>
          </div>
          <a className="scroll-hint" href="#sobre">
            <ArrowDown size={15} /> CONTINUE EXPLORANDO
          </a>
        </section>

        <section className="about-section section wrap" id="sobre">
          <div className="section-heading">
            <span className="section-number">01 / SOBRE MIM</span>
            <h2>
              Por trás do código<span className="text-primary">.</span>
            </h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>{portfolio.introduction}</p>
              <p>
                Fora do editor, você provavelmente vai me encontrar jogando ou assistindo a um filme
                de super-heróis. A mesma curiosidade que me leva a explorar esses universos também
                me faz querer entender como as coisas funcionam.
              </p>
              <div className="interest-list">
                <span>
                  <Code2 size={15} /> Tecnologia
                </span>
                <span>
                  <Gamepad2 size={15} /> Games
                </span>
                <span>
                  <Monitor size={15} /> Cinema
                </span>
              </div>
            </div>
            <blockquote>
              <span className="quote-mark">“</span>
              <p>Com grandes poderes vêm grandes responsabilidades.</p>
              <footer>UMA FRASE QUE LEVO PARA O CÓDIGO</footer>
              <span className="quote-comment">// construir com cuidado também é um superpoder</span>
            </blockquote>
          </div>
        </section>

        <section className="tech-section section wrap" id="tecnologias">
          <div className="section-heading horizontal-heading">
            <div>
              <span className="section-number">02 / MINHA CAIXA DE FERRAMENTAS</span>
              <h2>
                Ideias precisam de ferramentas<span className="text-primary">.</span>
              </h2>
            </div>
            <p>
              O que uso para transformar
              <br />o aprendizado em projetos reais.
            </p>
          </div>
          <div className="tech-grid">
            {portfolio.technologies.map((group, index) => {
              const Icon = [Code2, Monitor, Terminal, Database, GitBranch][index] ?? Code2;
              return (
                <div className="tech-group" key={group.category}>
                  <Icon size={20} className="text-primary" />
                  <h3>{group.category}</h3>
                  <div>
                    {group.items.map((tech) => (
                      <span key={tech} className="tech-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="projects-section section wrap" id="projetos">
          <div className="section-heading horizontal-heading">
            <div>
              <span className="section-number">03 / DO APRENDIZADO À PRÁTICA</span>
              <h2>
                Projetos selecionados<span className="text-primary">.</span>
              </h2>
            </div>
            <a
              className="text-link"
              href={`${github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              Todos no GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => {
              const visual = projectVisuals[project.slug] ?? {
                icon: Code2,
                label: "PROJETO",
                code: `// ${project.slug}`,
              };
              const Icon = visual.icon;

              return (
                <article className={`project-card project-${index}`} key={project.slug}>
                  <a
                    className="project-art"
                    href={`${github}/${project.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${project.title} no GitHub`}
                  >
                    <span className="project-art-label">{visual.label}</span>
                    <div className="project-art-center">
                      <div className="project-icon">
                        <Icon size={34} strokeWidth={1.4} />
                      </div>
                      <span>{project.slug}</span>
                      <div className="art-code-caption">{visual.code}</div>
                    </div>
                    <span className="project-art-open">
                      <ArrowUpRight size={18} />
                    </span>
                    <span className="project-art-index">0{index + 1}</span>
                  </a>
                  <div className="project-body">
                    <div className="project-title-row">
                      <h3>{project.title}</h3>
                      <Github size={18} className="text-muted-foreground" />
                    </div>
                    {project.description && <p>{project.description}</p>}
                    <div className="project-tags">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <a
                      href={`${github}/${project.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      Ver repositório <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              );
            })}
            <a
              className="more-projects"
              href={`${github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
            >
              <div className="more-icon">
                <Github size={31} />
              </div>
              <h3>A jornada continua.</h3>
              <p>
                Cada projeto, uma nova descoberta.
                <br />
                Acompanhe o que estou construindo.
              </p>
              <span>
                Explorar meu GitHub <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
        </section>

        <section className="connect-section wrap">
          <div>
            <span className="section-number">VAMOS TROCAR IDEIAS?</span>
            <h2>
              Boas conexões.
              <br />
              <span>Novas possibilidades.</span>
            </h2>
            <p>Curte tecnologia e construir coisas? Vamos conversar pelo GitHub.</p>
          </div>
          <a className="button-primary" href={github} target="_blank" rel="noreferrer">
            <Github size={19} /> Me encontre no GitHub <ArrowUpRight size={18} />
          </a>
        </section>
      </main>
      <footer className="site-footer wrap">
        <a href="#inicio" className="wordmark" aria-label="Voltar ao início">
          <span className="text-primary">&lt;</span>kilvy
          <span className="text-primary"> /&gt;</span>
        </a>
        <p>
          Feito com curiosidade, café e <Heart size={12} /> código.
        </p>
        <span>© {new Date().getFullYear()} Kilvy Emanuel</span>
      </footer>
    </div>
  );
}
