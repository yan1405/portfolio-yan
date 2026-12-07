import Image from "next/image";
import { Motif } from "./Motif";

const EMAIL = "yanguiilhermed42@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/yanguilhermesilva";
const GITHUB = "https://github.com/yan1405";
const PERSONA_REPO = "https://github.com/yan1405/persona_mvp_V2";
const PERSONA_LIVE = "https://persona-mvp-v2.vercel.app";
const CV = "/curriculo-yan-guilherme.pdf";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Yan Guilherme Oliveira da Silva",
  jobTitle: "Estudante de Técnico em Inteligência Artificial",
  email: `mailto:${EMAIL}`,
  address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressCountry: "BR" },
  sameAs: [LINKEDIN, GITHUB],
  award: [
    "Medalha de prata na OMASP 2024",
    "Classificado para a 2ª fase da OBMEP em 2022, 2023 e 2024",
    "Semifinalista do Empreenda Senac em 2025 e 2026",
    "Classificado para a 2ª fase da Olimpíada Nacional de IA (ONIA) em 2025 e 2026",
  ],
  affiliation: { "@type": "EducationalOrganization", name: "Senac Lapa Tito" },
  knowsAbout: [
    "Python",
    "SQL",
    "Análise de dados",
    "Business Intelligence",
    "IA generativa",
    "Next.js",
    "PostgreSQL",
  ],
};

function Logo() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <rect width="100" height="100" fill="#1c3faa" />
      <path d="M0 100V0A100 100 0 0 1 100 100Z" fill="#fff" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">
        Ir para o conteúdo
      </a>

      <header className="bar">
        <div className="bar__in">
          <a className="mark" href="#inicio" aria-label="Yan Guilherme, início">
            <Logo />
            <span>Yan Guilherme</span>
          </a>
          <nav className="nav" aria-label="Seções">
            <a href="#trajetoria">Trajetória</a>
            <a href="#conquistas">Conquistas</a>
            <a href="#consultoria">Projetos</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#formacao">Formação</a>
            <a href="#contato">Contato</a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* Primeira tela: a parede com os resultados */}
        <section className="sec hero" id="inicio" aria-labelledby="h-inicio">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m intro w2 h2">
                  <h1 id="h-inicio">Yan Guilherme, estudante de IA e dados</h1>
                  <p className="lead">
                    Aluno do <strong>Técnico em IA</strong> (Senac Lapa Tito, conclusão
                    prevista em 2027), <strong>consultor de IA</strong> para pequenas e
                    médias empresas e estagiário na Crescitech. Eu tiro horas de trabalho
                    repetitivo das equipes e ensino pessoas a usar IA.
                  </p>
                  <div className="frieze" aria-hidden="true">
                    <Motif kind="quarter" tone="cobalt" rot={0} index={0} />
                    <Motif kind="rings" tone="sky" rot={90} index={1} />
                    <Motif kind="diagonal" tone="sun" rot={180} index={2} />
                    <Motif kind="bowtie" tone="cobalt" rot={90} index={3} />
                    <Motif kind="dot" tone="sun" rot={0} index={4} />
                    <Motif kind="quarter" tone="ink" rot={270} index={5} />
                    <Motif kind="stripes" tone="sky" rot={0} index={6} />
                    <Motif kind="half" tone="cobalt" rot={180} index={7} />
                  </div>
                  <div className="actions">
                    <a className="btn" href={CV} download>
                      Baixar currículo em PDF
                    </a>
                    <a className="btn btn--line" href={`mailto:${EMAIL}`}>
                      Enviar e-mail
                    </a>
                  </div>
                </div>

                <div className="m m--cobalt num">
                  <div>
                    <b>30+</b>
                    <span className="unit">h por semana</span>
                  </div>
                  <p className="soft">
                    economizadas em categorização e redação de minutas, num escritório de
                    advocacia
                  </p>
                </div>
                <div className="m m--sun num">
                  <div>
                    <b>15+</b>
                    <span className="unit">advogados</span>
                  </div>
                  <p>mentorados em 3 meses para usar IA no dia a dia</p>
                </div>
                <div className="m m--sky num">
                  <div>
                    <b>2×</b>
                    <span className="unit">semifinalista</span>
                  </div>
                  <p className="soft">
                    no Empreenda Senac, com o Invest AI (2025) e o Persona (2026)
                  </p>
                </div>
                <div className="m num">
                  <div>
                    <b>3×</b>
                    <span className="unit">na OBMEP</span>
                  </div>
                  <p className="soft">
                    classificado para a 2ª fase em 2022, 2023 e 2024
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trajetória: o fio da história */}
        <section className="sec" id="trajetoria" aria-labelledby="h-trajetoria">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m w2">
                  <h2 id="h-trajetoria">Dos números à IA, e da IA ao resultado</h2>
                  <p>
                    Comecei na <strong>matemática</strong>: três classificações na OBMEP e
                    uma <strong>prata</strong> na OMASP. Em 2025 levei esse raciocínio
                    para <strong>dados e IA</strong>, e hoje ele funciona em{" "}
                    <strong>empresas reais</strong>.
                  </p>
                </div>
                <div className="m m--sky">
                  <p className="meta">2022 a 2024</p>
                  <h3>Números</h3>
                  <p>
                    <strong>OBMEP</strong> em 2022, 2023 e 2024, e{" "}
                    <strong>prata na OMASP</strong>. Também estudei Mercado Financeiro
                    (Finclass).
                  </p>
                </div>
                <div className="m">
                  <p className="meta soft">2025</p>
                  <h3>Dados e IA</h3>
                  <p>
                    Entrei no <strong>Técnico em IA</strong>, criei o Invest AI e cheguei
                    à <strong>semifinal</strong> do Empreenda Senac. Comecei a consultoria
                    de IA e o estágio.
                  </p>
                </div>

                <div className="m m--sun">
                  <p className="meta">2026</p>
                  <h3>Produto</h3>
                  <p>
                    Construí o <strong>Persona</strong>, um MVP de 18 telas, e voltei à{" "}
                    <strong>semifinal</strong> do Empreenda Senac.
                  </p>
                </div>
                <div className="m m--cobalt">
                  <p className="meta">Agora</p>
                  <h3>Trainee</h3>
                  <p className="soft">
                    Busco meu <strong>primeiro programa de trainee</strong> para aplicar
                    dados e IA em desafios de negócio.
                  </p>
                </div>
                <div className="m w2">
                  <h3>Onde apliquei</h3>
                  <ul className="list">
                    <li>
                      <strong>Consultor de IA</strong>, pequenas e médias empresas, 2025
                      até hoje: diagnóstico de processos e dados, automação e treinamento
                      de equipes.
                    </li>
                    <li>
                      <strong>Estagiário</strong> na Crescitech, 2025 até hoje: projetos
                      de IA de clientes e documentação em Markdown.
                    </li>
                    <li>
                      <strong>Jovem Aprendiz</strong> no IMC SASTE, 2025: notas fiscais e
                      faturas.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conquistas em números */}
        <section className="sec" id="conquistas" aria-labelledby="h-conquistas">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m m--cobalt w2 h2">
                  <h2 id="h-conquistas">Conquistas em números</h2>
                  <p className="soft">
                    <strong>Resultado no trabalho</strong>, medalha, classificações e
                    horas de estudo. Todos estão no meu currículo, com ano.
                  </p>
                  <div className="actions">
                    <a className="btn" href={CV} download>
                      Baixar currículo em PDF
                    </a>
                  </div>
                </div>
                <div className="m m--sun num">
                  <div>
                    <b className="word">Prata</b>
                    <span className="unit">OMASP, 2024</span>
                  </div>
                  <p>medalha na Olimpíada de Matemática das Escolas Estaduais de SP</p>
                </div>
                <div className="m num">
                  <div>
                    <b aria-label="menos de 4">&lt;4</b>
                    <span className="unit">meses</span>
                  </div>
                  <p className="soft">
                    para todos os advogados do escritório usarem IA no dia a dia
                  </p>
                </div>
                <div className="m m--sky num">
                  <div>
                    <b>18</b>
                    <span className="unit">telas</span>
                  </div>
                  <p className="soft">no MVP do Persona, com IA generativa e PostgreSQL</p>
                </div>
                <div className="m num">
                  <div>
                    <b>2.000</b>
                    <span className="unit">h de certificados</span>
                  </div>
                  <p className="soft">
                    Senac, em Gestão de Dados e em Business Intelligence com IA (1.000 h
                    cada)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projeto 1: consultoria */}
        <section className="sec" id="consultoria" aria-labelledby="h-consultoria">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m m--cobalt w2">
                  <h2 id="h-consultoria">Consultoria de IA em escritório de advocacia</h2>
                  <p className="soft">
                    Cliente anonimizado, por confidencialidade. Projeto como consultor de
                    IA, 2025.
                  </p>
                </div>
                <div className="m">
                  <h3>Problema</h3>
                  <p>
                    Os advogados gastavam horas por semana categorizando documentos e
                    redigindo minutas.
                  </p>
                </div>
                <div className="m">
                  <h3>Solução</h3>
                  <p>
                    Modelo de IA personalizado com <strong>foco na confidencialidade</strong>{" "}
                    dos dados, <strong>mentoria de mais de 15 advogados</strong> em 3 meses
                    e automação com skills.
                  </p>
                </div>
                <div className="m m--sun w2 big">
                  <h3>Resultado</h3>
                  <p>
                    Em <strong>menos de 4 meses</strong>, todos os advogados usavam IA no
                    dia a dia, com mais de <strong>30 horas</strong> de trabalho semanais
                    economizadas.
                  </p>
                </div>
                <div className="m w2">
                  <h3>Ferramentas</h3>
                  <p>
                    Python (docling e pandas) para tratar arquivos e convertê-los para
                    Markdown, e integração com APIs de LLMs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projeto 2: Persona */}
        <section className="sec" id="persona" aria-labelledby="h-persona">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m w2">
                  <h2 id="h-persona">Persona, sistema de evidências profissionais com IA</h2>
                  <p>
                    MVP com 18 telas, autenticação, PostgreSQL com RLS, PWA e integração
                    com LLM via API, reconstruído na versão 2 com testes automatizados.
                  </p>
                </div>
                <div className="m m--cobalt">
                  <h3>Semifinal do Empreenda Senac 2026</h3>
                  <p className="soft">
                    Classificado em dupla. As telas usam dados de demonstração.
                  </p>
                </div>
                <div className="m">
                  <h3>Tecnologias</h3>
                  <ul className="list">
                    <li>Next.js e TypeScript</li>
                    <li>Supabase e Prisma</li>
                    <li>Deploy de preview na Vercel</li>
                  </ul>
                </div>

                <div className="m shot shot--fit w3 h2">
                  <Image
                    src="/img/persona-inicio.webp"
                    alt="Tela Início do Persona: saudação, busca e as etapas do diagnóstico até o score observado."
                    width={1380}
                    height={782}
                    sizes="(max-width: 640px) 100vw, 960px"
                  />
                </div>
                <div className="m m--sun h2">
                  <h3>Código e prévia no ar</h3>
                  <p>O repositório é público e há uma prévia do Persona na Vercel.</p>
                  <div className="actions actions--stack">
                    <a className="btn" href={PERSONA_REPO} target="_blank" rel="noreferrer">
                      Ver código no GitHub
                    </a>
                    <a className="btn btn--line" href={PERSONA_LIVE} target="_blank" rel="noreferrer">
                      Abrir o Persona
                    </a>
                  </div>
                </div>

                <div className="m shot shot--center w4 h2">
                  <Image
                    src="/img/persona-agente.webp"
                    alt="Conversa com o Agente Persona, que responde o que falta para o score observado e cita a origem."
                    width={1380}
                    height={650}
                    sizes="(max-width: 640px) 100vw, 1264px"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projeto 3: Invest AI */}
        <section className="sec" id="invest-ai" aria-labelledby="h-invest">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m m--sun w2">
                  <h2 id="h-invest">Invest AI, educação financeira com IA</h2>
                  <p>
                    Plataforma com chatbot, calculadora e simulador de investimentos com
                    dados de Selic e IPCA. Meu primeiro projeto no Empreenda Senac.
                  </p>
                </div>
                <div className="m m--cobalt">
                  <h3>Semifinalista do Empreenda Senac 2025</h3>
                  <p className="soft">Projeto em equipe, antes do Persona.</p>
                </div>
                <Motif kind="dot" tone="sky" rot={0} index={2} />
                <div className="m w2">
                  <h3>O que a plataforma tem</h3>
                  <ul className="list">
                    <li>Chatbot de educação financeira</li>
                    <li>Calculadora</li>
                    <li>Simulador de investimentos</li>
                    <li>Dados de Selic e IPCA</li>
                  </ul>
                </div>
                <Motif kind="quarter" tone="cobalt" rot={270} index={3} />
                <Motif kind="diagonal" tone="sun" rot={90} index={4} />
              </div>
            </div>
          </div>
        </section>

        {/* Habilidades */}
        <section className="sec" id="habilidades" aria-labelledby="h-habilidades">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m m--cobalt w2">
                  <h2 id="h-habilidades">Habilidades</h2>
                  <p className="soft">
                    Python e SQL no centro, com IA generativa e desenvolvimento web
                    em volta.
                  </p>
                </div>
                <Motif kind="stripes" tone="white" rot={90} index={1} />
                <Motif kind="quarter" tone="ink" rot={270} index={2} />

                <div className="m">
                  <h3>Linguagens e dados</h3>
                  <ul className="list">
                    <li>Python</li>
                    <li>SQL (PostgreSQL)</li>
                    <li>pandas e docling</li>
                    <li>Análise e gestão de dados</li>
                    <li>Business Intelligence</li>
                  </ul>
                </div>
                <div className="m m--sky">
                  <h3>IA</h3>
                  <ul className="list">
                    <li>LLMs e APIs de LLMs</li>
                    <li>IA generativa e prompting</li>
                    <li>Agentes e skills</li>
                    <li>Automação de processos</li>
                    <li>Claude Code</li>
                  </ul>
                </div>
                <div className="m">
                  <h3>Desenvolvimento</h3>
                  <ul className="list">
                    <li>Next.js e TypeScript</li>
                    <li>Supabase e Prisma</li>
                    <li>PWA</li>
                    <li>Vercel</li>
                    <li>MVP</li>
                  </ul>
                </div>
                <div className="m m--sun">
                  <h3>Idiomas</h3>
                  <ul className="list">
                    <li>Português nativo</li>
                    <li>Inglês em curso (Fluency Academy)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Formação e certificados */}
        <section className="sec" id="formacao" aria-labelledby="h-formacao">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m m--cobalt w2">
                  <h2 id="h-formacao">Formação e certificados</h2>
                  <p className="soft">Cursos concluídos, em andamento e olimpíadas.</p>
                </div>
                <Motif kind="rings" tone="sky" rot={180} index={1} />
                <Motif kind="diagonal" tone="white" rot={0} index={2} />

                <div className="m m--sun">
                  <h3>Técnico em Inteligência Artificial</h3>
                  <p className="meta">Senac Lapa Tito, integrado ao Ensino Médio</p>
                  <p>3.000 h, de 2025 até dez/2027 (previsto).</p>
                </div>
                <div className="m">
                  <h3>Gestão de Dados</h3>
                  <p className="meta soft">Senac</p>
                  <p>Certificado de 1.000 h.</p>
                </div>
                <div className="m">
                  <h3>Business Intelligence com IA</h3>
                  <p className="meta soft">Senac</p>
                  <p>Certificado de 1.000 h.</p>
                </div>
                <div className="m">
                  <h3>Introduction to Modern AI</h3>
                  <p className="meta soft">Cisco Networking Academy</p>
                  <p>Concluído em março de 2026.</p>
                </div>

                <div className="m">
                  <h3>Claude Architect (trilha em andamento)</h3>
                  <p className="meta soft">Anthropic</p>
                  <p>Concluído até agora: Product Foundations (Claude Code).</p>
                </div>
                <div className="m">
                  <h3>Lógica de Programação</h3>
                  <p className="meta soft">SENAI-SP</p>
                  <p>14 h, em junho de 2025.</p>
                </div>
                <div className="m">
                  <h3>Introdução à IA e à Lógica de Programação</h3>
                  <p className="meta soft">DIO</p>
                  <p>Em julho de 2025.</p>
                </div>
                <div className="m">
                  <h3>Olimpíada Nacional de Inteligência Artificial</h3>
                  <p className="meta soft">ONIA, 2025 e 2026</p>
                  <p>Classificado para a 2ª fase, <strong>2 vezes</strong>.</p>
                </div>

                <div className="m">
                  <h3>Inglês</h3>
                  <p className="meta soft">Fluency Academy</p>
                  <p>Curso online em andamento.</p>
                </div>
                <div className="m">
                  <h3>Mercado Financeiro</h3>
                  <p className="meta soft">Finclass</p>
                  <p>Curso online, de 2023 a 2024.</p>
                </div>
                <div className="m m--sun">
                  <h3>Olimpíada de Matemática das Escolas Estaduais</h3>
                  <p className="meta">OMASP, 2024</p>
                  <p><strong>Medalha de prata.</strong></p>
                </div>
                <div className="m">
                  <h3>Olimpíada Brasileira de Matemática das Escolas Públicas</h3>
                  <p className="meta soft">OBMEP, 2022, 2023 e 2024</p>
                  <p>Classificado para a 2ª fase, <strong>3 vezes</strong>.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contato */}
        <section className="sec" id="contato" aria-labelledby="h-contato">
          <div className="wrap">
            <div className="wallbox">
              <div className="wall">
                <div className="m m--cobalt w2 h2">
                  <h2 id="h-contato">Contato</h2>
                  <p className="soft">
                    Procuro meu <strong>primeiro programa de trainee</strong> em tecnologia
                    e dados. Se a vaga junta <strong>dados, IA e finanças</strong>, vamos
                    conversar: escreva por e-mail ou chame no LinkedIn.
                  </p>
                  <div className="actions">
                    <a className="btn" href={`mailto:${EMAIL}`}>
                      Enviar e-mail
                    </a>
                    <a className="btn btn--line" href={LINKEDIN} target="_blank" rel="noreferrer">
                      Abrir LinkedIn
                    </a>
                  </div>
                </div>
                <div className="m w2">
                  <h3>Currículo</h3>
                  <p>Resumo de uma página, em PDF.</p>
                  <div className="actions">
                    <a className="btn btn--line" href={CV} download>
                      Baixar currículo em PDF
                    </a>
                  </div>
                </div>
                <div className="m grow-sm">
                  <h3>Código</h3>
                  <p>Os repositórios públicos estão no GitHub.</p>
                  <div className="actions">
                    <a className="btn btn--line" href={GITHUB} target="_blank" rel="noreferrer">
                      Ver GitHub
                    </a>
                  </div>
                </div>
                <Motif kind="bowtie" tone="sun" rot={90} index={1} hideOnSmall />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <span>© 2026 Yan Guilherme Oliveira da Silva</span>
          <span>São Paulo, SP</span>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
    </>
  );
}
