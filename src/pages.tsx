import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  BookOpen,
  Heart,
  Leaf,
  Sparkles,
  ArrowDown,
  FileText,
  FileSpreadsheet,
  Download,
  GraduationCap,
  Mail,
  ArrowUpRight,
  Check,
  Globe,
  Accessibility,
  Activity,
  Building2,
  ShieldCheck,
  Search,
} from 'lucide-react';
import {
  Connection,
  Gallery,
  LinkButton,
  PageHeading,
  Photo,
  ProjectCards,
} from './components';
import { resolveAuniPath } from './paths';
import {
  areas,
  institution,
  institutionalDocuments,
  news,
  projectDocuments,
  publications,
  purposes,
  studentPortal,
} from './content';
import noticesData from './content/notices.json';

const pillars = [
  {
    icon: BookOpen,
    tag: 'Educação & Cultura',
    title: 'Aprender e compartilhar',
    text: 'Ensino, pesquisa e produção cultural com impacto.',
    color: 'blue',
  },
  {
    icon: Leaf,
    tag: 'Meio Ambiente',
    title: 'Sustentabilidade',
    text: 'Projetos de conservação, economia circular e clima.',
    color: 'yellow',
  },
  {
    icon: Heart,
    tag: 'Cidadania',
    title: 'Direitos e participação',
    text: 'Promoção de direitos, assistência social e inclusão.',
    color: 'pink',
  },
  {
    icon: Sparkles,
    tag: 'Inovação',
    title: 'Tecnologia & Dados',
    text: 'Pesquisas, indicadores e tecnologias aplicadas.',
    color: 'azure',
  },
];

export function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="tiny-star">✳</span> Juntos, somos AUNI
            </p>
            <h1>
              Associação
              <br />
              <span className="hero-highlight">Nacional</span>
              <br />
              União<span className="text-pink">.</span>
            </h1>
            <p className="hero-description">
              A AUNI promove estudos, projetos e ações que unem educação,
              cidadania, meio ambiente, inovação e desenvolvimento social.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <LinkButton href="/projetos.html">
                Conheça nossos projetos
              </LinkButton>
              <a href={resolveAuniPath('/contato.html')} className="text-link">
                Seja voluntário <ArrowUpRight size={18} />
              </a>
            </div>
            <a href="#pilares" className="hero-scroll">
              <span>
                <ArrowDown size={16} />
              </span>{' '}
              Conheça o que nos une
            </a>
          </div>
          <div className="hero-art">
            <div className="hero-photo">
              <Photo
                name="slid-1920x1080-01"
                alt="Menina com camiseta AUNI segurando uma bola de basquete"
                eager
              />
            </div>
            <div className="hero-sticker">
              <Heart size={24} aria-hidden="true" />
              <span>
                Conhecimento.
                <br />
                Conexão. <strong>União.</strong>
              </span>
            </div>
            <Connection className="hero-connection" />
            <span className="hero-orbit" aria-hidden="true" />
            <span className="hero-spark" aria-hidden="true">
              ✳
            </span>
            <span className="photo-caption">
              EDUCAÇÃO · CIDADANIA · DESENVOLVIMENTO
            </span>
          </div>
        </div>
      </section>
      <div className="values-ribbon" aria-hidden="true">
        <div className="shell flex flex-wrap items-center justify-between gap-4">
          <span>Conhecimento</span>
          <span>✳</span>
          <span>Cidadania</span>
          <span>✳</span>
          <span>Meio ambiente</span>
          <span>✳</span>
          <span>Inovação</span>
          <span>✳</span>
          <span>Desenvolvimento social</span>
        </div>
      </div>
      <section id="pilares" className="section-space">
        <div className="shell">
          <div className="section-top">
            <div>
              <p className="eyebrow">O que nos move</p>
              <h2>
                Nossos pilares<span className="text-pink">.</span>
              </h2>
            </div>
            <a href={resolveAuniPath('/areas.html')} className="text-link">
              Todas as áreas de atuação <ArrowUpRight size={19} />
            </a>
          </div>
          <div className="pillars-layout">
            <div className="pillars-photo">
              <Photo
                name="interno-1200x900-01"
                alt="Pessoas unindo as mãos sobre um mapa"
              />
              <div className="pillars-photo-label">
                <Connection />
                <span>
                  O nosso ponto
                  <br />
                  de encontro é a <strong>união.</strong>
                </span>
              </div>
            </div>
            <div className="pillar-grid">
              {pillars.map(({ icon: Icon, ...pillar }) => (
                <article
                  className={`pillar pillar-${pillar.color}`}
                  key={pillar.title}
                >
                  <div className="flex justify-between items-start gap-3">
                    <span className="pillar-icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </span>
                    <span className="pillar-tag">{pillar.tag}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section-space projects-section">
        <div className="shell">
          <div className="section-top">
            <div>
              <p className="eyebrow">Da união à ação</p>
              <h2>
                Projetos em destaque<span className="text-pink">.</span>
              </h2>
            </div>
            <LinkButton href="/projetos.html" secondary>
              Todos os projetos
            </LinkButton>
          </div>
          <ProjectCards />
        </div>
      </section>
      <section className="section-space">
        <div className="shell">
          <div className="section-top">
            <div>
              <p className="eyebrow">Conexões em imagens</p>
              <h2>
                Nossa galeria<span className="text-pink">.</span>
              </h2>
            </div>
            <span className="text-muted text-sm">
              Um olhar para o universo AUNI.
            </span>
          </div>
          <Gallery />
        </div>
      </section>
    </>
  );
}

export function About() {
  return (
    <>
      <PageHeading
        eyebrow="Nossa essência"
        title="Quem Somos"
        text="Associação Nacional União — AUNI."
      />
      <section className="shell section-space">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="eyebrow">Associação Nacional União</p>
            <h2>Conhecimento que aproxima.</h2>
            <p className="mt-6 text-muted text-lg leading-8">
              A AUNI – Associação Nacional União – é uma organização dedicada a
              promover conhecimento científico, cidadania, direitos humanos e
              desenvolvimento sustentável.
            </p>
          </div>
          <Photo
            name="interno-1200x900-02"
            alt="Imagem institucional do acervo AUNI"
            className="rounded-[2rem] w-full"
          />
        </div>
        <h2 className="mt-20 mb-8">Finalidades</h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {purposes.map((text) => (
            <li className="purpose" key={text}>
              <Check size={18} className="shrink-0 text-blue" />
              {text}.
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

const areaIcons = [
  BookOpen,
  Activity,
  Leaf,
  Heart,
  Sparkles,
  Accessibility,
  Globe,
  Building2,
];

export function Areas() {
  return (
    <>
      <PageHeading eyebrow="Nossas conexões" title="Áreas de Atuação" />
      <section className="shell section-space grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {areas.map(([title, text], i) => {
          const Icon = areaIcons[i];
          return (
            <article className="area-card" key={title}>
              <span className={`area-icon tone-${i % 4}`}>
                <Icon size={28} />
              </span>
              <h2>{title}</h2>
              <p className="text-muted mt-4 leading-7">{text}</p>
            </article>
          );
        })}
      </section>
    </>
  );
}

export function Projects() {
  return (
    <>
      <PageHeading eyebrow="Da união à ação" title="Projetos" />
      <section className="shell section-space">
        <ProjectCards detail />
      </section>
    </>
  );
}

export function Editorial({ publication = false }: { publication?: boolean }) {
  const items = publication ? publications : news;
  return (
    <>
      <PageHeading
        eyebrow={publication ? 'Pesquisas e conhecimento' : 'Acompanhe a AUNI'}
        title={publication ? 'Publicações' : 'Notícias'}
      />
      <section className="shell section-space">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map(([title, text], i) => (
            <article key={title} className="editorial-card">
              <span className="editorial-number">0{i + 1}</span>
              <h2>{title}</h2>
              <p className="mt-5 text-muted leading-7">{text}</p>
              <a
                className="text-link mt-6"
                href={resolveAuniPath(publication ? '/transparencia.html' : '/projetos.html')}
              >
                {publication ? 'Ver documentos públicos' : 'Conhecer projetos'}{' '}
                <ArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export function Contact() {
  const [opened, setOpened] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `Nome: ${data.get('nome')}\nE-mail: ${data.get('email')}\n\n${data.get('mensagem')}`;
    window.location.href = `mailto:contato@anuniao.com.br?subject=${encodeURIComponent(String(data.get('assunto')))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return (
    <>
      <PageHeading eyebrow="Vamos conversar" title="Fale Conosco" />
      <section className="shell section-space grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2>
            O primeiro passo
            <br />é uma conversa<span className="text-pink">.</span>
          </h2>
          <p className="text-muted mt-6 leading-8">
            Use o formulário ou envie e-mail para a AUNI. Para enviar sua
            mensagem, será aberto o aplicativo de e-mail do seu dispositivo.
          </p>
          <a href="mailto:contato@anuniao.com.br" className="contact-mail">
            <Mail size={22} />
            contato@anuniao.com.br
          </a>
          <div className="mt-6 text-sm text-muted leading-7">
            <p><strong>CNPJ:</strong> {institution.cnpj}</p>
            <p><strong>Telefone:</strong> {institution.telefone}</p>
            <p><strong>Sede:</strong> {institution.endereco}</p>
            <p>
              <strong>Editais e Contratações:</strong>{' '}
              <a className="underline" href="mailto:anuniaocontratacao@gmail.com">
                anuniaocontratacao@gmail.com
              </a>
            </p>
          </div>
          <Connection className="w-40 mt-10 text-blue" />
        </div>
        <form onSubmit={submit} className="contact-form">
          <div className="grid gap-6 sm:grid-cols-2">
            <label>
              Nome
              <input
                name="nome"
                autoComplete="name"
                required
                placeholder="Como podemos chamar você?"
              />
            </label>
            <label>
              E-mail
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="voce@exemplo.com"
              />
            </label>
          </div>
          <label>
            Assunto
            <input
              name="assunto"
              required
              placeholder="Sobre o que você quer conversar?"
            />
          </label>
          <label>
            Mensagem
            <textarea
              name="mensagem"
              rows={6}
              required
              placeholder="Escreva sua mensagem…"
            />
          </label>
          <button className="button button-primary" type="submit">
            Abrir aplicativo de e-mail <ArrowUpRight size={19} />
          </button>
          <p className="text-sm text-muted leading-6" role="status">
            {opened
              ? 'A abertura do aplicativo de e-mail foi solicitada. Confira a mensagem e conclua o envio nele. Se não abrir, use o endereço de e-mail ao lado.'
              : 'O envio será concluído por você no seu aplicativo de e-mail.'}
          </p>
        </form>
      </section>
    </>
  );
}

export function Transparency() {
  const projectFilters = useMemo(
    () => ['Todos', ...Array.from(new Set(projectDocuments.map((d) => d.project)))],
    [],
  );
  const [selectedProject, setSelectedProject] = useState('Todos');

  const visibleProjects = useMemo(
    () =>
      selectedProject === 'Todos'
        ? projectDocuments
        : projectDocuments.filter((d) => d.project === selectedProject),
    [selectedProject],
  );

  return (
    <>
      <PageHeading
        eyebrow="Informação de acesso público"
        title="Transparência"
        text="Dados institucionais, atos constitutivos, painéis financeiros e termos de fomento."
      />

      <section className="shell section-space" id="dados-instituicao">
        <h2 className="mb-8">Dados da Instituição</h2>
        <div className="rounded-3xl border border-[#e3e7f3] bg-white divide-y divide-[#edf0f5] overflow-hidden mb-16">
          <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
              <span className="font-semibold text-sm md:w-48 shrink-0">CNPJ</span>
              <span className="text-sm font-mono font-semibold">{institution.cnpj} (Ativa)</span>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                className="button button-secondary"
                href={resolveAuniPath(institution.cnpjFile)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Baixar CNPJ (PDF) <Download size={16} />
              </a>
              <a
                className="button button-secondary"
                href={resolveAuniPath(institution.estatutoFile)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Estatuto Social (PDF) <Download size={16} />
              </a>
            </div>
          </div>
          {[
            ['Razão Social', institution.razaoSocial],
            ['Endereço da Sede', institution.endereco],
            ['Telefone', institution.telefone],
            ['E-mails Oficiais', institution.emails],
            ['Natureza Jurídica', institution.natureza],
          ].map(([label, value]) => (
            <div key={label} className="p-6 flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
              <span className="font-semibold text-sm md:w-48 shrink-0">{label}</span>
              <span className="text-sm text-muted">{value}</span>
            </div>
          ))}
        </div>

        <h2 className="mb-8" id="documentos">Documentos Institucionais e Painéis</h2>
        <div className="document-list mb-16">
          {institutionalDocuments.map((doc) => (
            <a
              className="document-row"
              key={doc.path}
              href={resolveAuniPath(doc.path)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="document-icon">
                {doc.type === 'XLSX' ? <FileSpreadsheet size={25} /> : <FileText size={25} />}
              </span>
              <div className="flex-1">
                <h3>{doc.title}</h3>
                <p className="text-muted text-sm mt-2">{doc.text}</p>
              </div>
              <span className="file-type">{doc.type}</span>
              <Download size={20} aria-label="Abrir documento em nova aba" />
            </a>
          ))}
        </div>

        <h2 className="mb-6" id="documentos-projetos">Termos de Fomento por Projeto</h2>
        <div
          className="flex flex-wrap gap-3 mb-8"
          role="group"
          aria-label="Filtrar documentos por projeto"
        >
          {projectFilters.map((proj) => {
            const active = selectedProject === proj;
            return (
              <button
                key={proj}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedProject(proj)}
                className={`rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-blue text-white'
                    : 'border border-[#bbc2d9] text-blue hover:bg-[#e8edfc]'
                }`}
              >
                {proj}
              </button>
            );
          })}
        </div>

        <div className="document-list mb-16">
          {visibleProjects.map((doc) => (
            <a
              className="document-row"
              key={doc.path}
              href={resolveAuniPath(doc.path)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="document-icon">
                <FileText size={25} />
              </span>
              <div className="flex-1">
                <span className="inline-block text-[10px] uppercase tracking-wider font-semibold text-pink mb-1">
                  {doc.project}
                </span>
                <h3>{doc.title}</h3>
                <p className="text-muted text-sm mt-2">{doc.text}</p>
              </div>
              <span className="file-type">{doc.type}</span>
              <Download size={20} aria-label="Abrir documento em nova aba" />
            </a>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-16">
          <div className="rounded-3xl border border-[#e3e7f3] bg-[#f7f8fc] p-7 flex flex-col">
            <h3 className="mb-2">Editais e Chamamentos</h3>
            <p className="text-sm text-muted leading-7 mb-6">
              Consulte cotações prévias, editais completos em PDF e prazos de contratação.
            </p>
            <div className="mt-auto">
              <LinkButton href="/editais.php" secondary>Ver editais</LinkButton>
            </div>
          </div>
          <div className="rounded-3xl border border-[#e3e7f3] bg-[#f7f8fc] p-7 flex flex-col">
            <h3 className="mb-2 flex items-center gap-2">
              <ShieldCheck size={20} className="text-pink" /> Privacidade (LGPD)
            </h3>
            <p className="text-sm text-muted leading-7 mb-6">
              Política oficial de proteção de dados em conformidade com a Lei nº 13.709/2018.
            </p>
            <div className="mt-auto">
              <LinkButton href="/privacidade.html" secondary>Ler termos</LinkButton>
            </div>
          </div>
          <div className="rounded-3xl border border-[#e3e7f3] bg-[#f7f8fc] p-7 flex flex-col">
            <h3 className="mb-2">Regulamento Geral</h3>
            <p className="text-sm text-muted leading-7 mb-6">
              Diretrizes gerais aplicáveis às campanhas sociais e de incentivo promovidas pela AUNI.
            </p>
            <div className="mt-auto">
              <LinkButton href="/regulamento.html" secondary>Ler regulamento</LinkButton>
            </div>
          </div>
        </div>

        <div className="faq">
          <p className="eyebrow">Dúvidas e escuta</p>
          <h2 className="mb-8">FAQ e Canal de Integridade</h2>
          <details>
            <summary>Como acessar documentos anteriores?</summary>
            <p>
              Use as seções acima ou solicite por e-mail:{' '}
              <a href="mailto:contato@anuniao.com.br">contato@anuniao.com.br</a>
              .
            </p>
          </details>
          <details>
            <summary>Como reportar uma irregularidade?</summary>
            <p>
              Envie para{' '}
              <a href="mailto:contato@anuniao.com.br?subject=Canal%20de%20Integridade">
                contato@anuniao.com.br
              </a>{' '}
              com o assunto “Canal de Integridade”.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}

export function Notices() {
  const [now, setNow] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('Todos');
  const [statusFilter, setStatusFilter] = useState('Todos');

  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const categories = useMemo(
    () => Array.from(new Set(noticesData.map((n) => n.categoria || 'MOVIMENTA MINAS'))),
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return noticesData.filter((notice) => {
      const cat = notice.categoria || 'MOVIMENTA MINAS';
      const isClosed = notice.status === 'encerrado' || (now !== null && now > Date.parse(notice.dataLimite));
      const matchQ = !q || `${notice.titulo} ${cat}`.toLowerCase().includes(q);
      const matchProj = projectFilter === 'Todos' || cat === projectFilter;
      const matchStatus =
        statusFilter === 'Todos' ||
        (statusFilter === 'Abertos' && !isClosed) ||
        (statusFilter === 'Encerrados' && isClosed);
      return matchQ && matchProj && matchStatus;
    });
  }, [search, projectFilter, statusFilter, now]);

  return (
    <>
      <PageHeading eyebrow="Processos de contratação" title="Editais" />
      <section className="shell section-space">
        <div className="notice-banner">
          <div>
            <p className="eyebrow">Envie suas propostas</p>
            <h2>Participe dos nossos editais.</h2>
            <p className="mt-4 leading-7">
              Encaminhe sua documentação e propostas diretamente para{' '}
              <strong>anuniaocontratacao@gmail.com</strong>. Consulte também os termos no{' '}
              <a className="underline" href={resolveAuniPath('/transparencia.html')}>
                Portal da Transparência
              </a>
              .
            </p>
          </div>
          <LinkButton href="mailto:anuniaocontratacao@gmail.com">
            Enviar e-mail
          </LinkButton>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-12 items-end rounded-3xl border border-[#e3e7f3] bg-[#f7f8fc] p-6">
          <div className="md:col-span-6">
            <label htmlFor="auni-search" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue">
              Buscar Edital
            </label>
            <div className="relative">
              <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                id="auni-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Ex: Movimenta Minas..."
                className="w-full rounded-xl border border-[#d6daea] bg-white py-2.5 pr-4 pl-10 text-sm"
              />
            </div>
          </div>
          <div className="md:col-span-3">
            <label htmlFor="auni-proj" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue">
              Projeto
            </label>
            <select
              id="auni-proj"
              value={projectFilter}
              onChange={(e) => setProjectFilter(e.target.value)}
              className="w-full rounded-xl border border-[#d6daea] bg-white px-3 py-2.5 text-sm"
            >
              <option value="Todos">Todos os projetos</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-3">
            <label htmlFor="auni-status" className="block text-xs font-semibold uppercase tracking-wider mb-2 text-blue">
              Status
            </label>
            <select
              id="auni-status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-xl border border-[#d6daea] bg-white px-3 py-2.5 text-sm"
            >
              <option value="Todos">Todos ({noticesData.length})</option>
              <option value="Abertos">Abertos</option>
              <option value="Encerrados">Encerrados</option>
            </select>
          </div>
        </div>

        <div className="mt-8 space-y-4">
          {filtered.map((notice) => {
            const isClosed = notice.status === 'encerrado' || (now !== null && now > Date.parse(notice.dataLimite));
            return (
              <details className="notice-details" key={notice.id} open>
                <summary>
                  <span>{notice.titulo}</span>
                  <span className="status-badge">
                    {now === null && notice.status !== 'encerrado'
                      ? 'Consulte o prazo'
                      : isClosed
                        ? 'Encerrado'
                        : 'Aberto'}
                  </span>
                </summary>
                <div className="notice-body">
                  <p>
                    Prazo para o envio de propostas: de 19/07/2026 até{' '}
                    {notice.display} (horário de Brasília).
                  </p>
                  <p className="mt-3">
                    Envie suas propostas para{' '}
                    <a
                      className="underline"
                      href="mailto:anuniaocontratacao@gmail.com"
                    >
                      anuniaocontratacao@gmail.com
                    </a>
                    .
                  </p>
                  <a
                    className="button button-secondary mt-6"
                    href={resolveAuniPath(`/uploads/editais/${encodeURIComponent(notice.pdf)}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir edital PDF <Download size={18} />
                  </a>
                </div>
              </details>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-center text-muted py-8 text-sm">
              Nenhum edital encontrado para os filtros aplicados.
            </p>
          )}
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  const sections = [
    {
      id: 'priv-1',
      title: '1. Identificação e Contato',
      body: (
        <>
          <p><strong>Nome Empresarial:</strong> {institution.razaoSocial}</p>
          <p><strong>CNPJ:</strong> {institution.cnpj}</p>
          <p><strong>Sede:</strong> {institution.endereco}</p>
          <p>
            <strong>Contato / DPO (LGPD):</strong>{' '}
            <a className="underline text-blue" href="mailto:contato@anuniao.com.br">
              contato@anuniao.com.br
            </a>
          </p>
        </>
      ),
    },
    {
      id: 'priv-2',
      title: '2. Dados Coletados',
      body: (
        <p>
          A AUNI coleta exclusivamente os dados pessoais necessários à execução de seus projetos
          educacionais, esportivos e socioprodutivos e à prestação de contas junto aos órgãos
          públicos concedentes, abrangendo identificação cadastral, vestuário/materiais, indicadores
          socioeconômicos, localização, informações médicas essenciais de segurança e canais de contato.
        </p>
      ),
    },
    {
      id: 'priv-3',
      title: '3. Métodos de Coleta',
      body: (
        <p>
          Os dados são coletados nos formulários oficiais dos domínios{' '}
          <strong>anuniao.com.br</strong> e da plataforma parceira{' '}
          <strong>auni.plataformaintegra.com.br</strong>, além de confirmações presenciais nos
          núcleos de atendimento.
        </p>
      ),
    },
    {
      id: 'priv-4',
      title: '4. Dados Sensíveis e Menores',
      body: (
        <p>
          Dados de menores de idade exigem consentimento e dados do responsável legal, observando o
          Estatuto da Criança e do Adolescente (ECA). Informações de saúde são tratadas apenas para
          segurança em atividades físicas e cumprimento regulatório perante a ANPD e LGPD.
        </p>
      ),
    },
    {
      id: 'priv-5',
      title: '5. Finalidade e Compartilhamento',
      body: (
        <p>
          Utilizam-se os dados para comprovação da concessão do benefício ao público-alvo junto a
          Ministérios e órgãos de controle, confecção de materiais, socorros de emergência e
          prestação de contas pública (conforme{' '}
          <a className="underline text-blue" href={resolveAuniPath('/transparencia.html')}>
            Transparência
          </a>
          ).
        </p>
      ),
    },
    {
      id: 'priv-6',
      title: '6. Armazenamento e Segurança',
      body: (
        <p>
          Conforme prazos de retenção dos Termos de Fomento (não inferior a 10 anos), os registros
          são mantidos em infraestrutura segura com criptografia de senhas e controle restrito a
          colaboradores autenticados.
        </p>
      ),
    },
    {
      id: 'priv-7',
      title: '7. Direitos do Titular (LGPD)',
      body: (
        <p>
          Solicitações de correção, anonimização, exclusão ou revogação de consentimento podem ser
          formalizadas através da{' '}
          <a className="underline text-blue" href={resolveAuniPath('/contato.html')}>
            página de contato
          </a>{' '}
          ou pelo e-mail{' '}
          <a className="underline text-blue" href="mailto:contato@anuniao.com.br">
            contato@anuniao.com.br
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <>
      <PageHeading
        eyebrow="LGPD · Lei nº 13.709/2018"
        title="Termos de Privacidade"
        text="Política institucional de proteção de dados pessoais da Associação Nacional União — AUNI."
      />
      <section className="shell section-space grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] items-start">
        <aside className="rounded-3xl bg-[#f7f8fc] border border-[#e3e7f3] p-6 lg:sticky lg:top-28">
          <h2 className="text-lg mb-4">Índice</h2>
          <nav aria-label="Índice dos Termos de Privacidade" className="flex flex-col gap-2 text-sm">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-muted hover:text-blue hover:underline py-1">
                {s.title}
              </a>
            ))}
          </nav>
        </aside>
        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="rounded-3xl border border-[#e3e7f3] bg-white p-8">
              <h2 className="text-2xl mb-4">{s.title}</h2>
              <div className="text-muted leading-8 space-y-3 text-sm">{s.body}</div>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

export function Rules() {
  const clauses = [
    ['1. Das Campanhas', 'A AUNI promove campanhas de incentivo e cunho social voltadas à inclusão comunitária, cidadania, cultura, esporte e bem-estar, sem finalidade comercial ou obtenção de vantagem financeira.'],
    ['2. Dos Objetivos', 'Estimular o pertencimento, convivência, participação ativa nas atividades educativas e esportivas e apoio a causas sociais no âmbito dos projetos mantidos pela associação.'],
    ['3. Da Base Legal', 'Realizadas em conformidade com a Constituição Federal (arts. 5º e 203), Código Civil (art. 53), Lei nº 5.768/1971, Decreto nº 70.951/1972 e Lei nº 9.790/1999 (sem arrecadação para custeio).'],
    ['4. Do Período e Participação', 'Cronogramas, locais e critérios são divulgados no portal institucional. As inscrições ocorrem exclusivamente por meio eletrônico nos canais oficiais da AUNI.'],
    ['5. Dos Brindes e Recursos', 'Itens e materiais de apoio originam-se de doações ou recursos próprios específicos, nunca desviando verbas vinculadas a parcerias públicas salvo previsão expressa no instrumento.'],
    ['6. Prazos e Retirada', 'Resultados divulgados nos canais oficiais; retiradas na sede em até 15 dias após contato oficial com documento com foto e formalização via recibo de entrega.'],
    ['7. Uso de Imagem e LGPD', 'Autorização de imagem destacada da inscrição e tratamento integralmente sujeito à Lei nº 13.709/2018 (LGPD) e ao Estatuto da Criança e do Adolescente.'],
  ];

  return (
    <>
      <PageHeading
        eyebrow="Diretrizes Institucionais"
        title="Regulamento Geral de Campanhas"
        text="Normas aplicáveis às campanhas de incentivo e ações sociais promovidas pela AUNI."
      />
      <section className="shell section-space grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] items-start">
        <aside className="rounded-3xl bg-[#f7f8fc] border border-[#e3e7f3] p-6 lg:sticky lg:top-28">
          <h2 className="text-lg mb-4">Cláusulas</h2>
          <nav aria-label="Cláusulas do regulamento" className="flex flex-col gap-2 text-sm">
            {clauses.map(([title], idx) => (
              <a key={title} href={`#reg-${idx + 1}`} className="text-muted hover:text-blue hover:underline py-1">
                {title}
              </a>
            ))}
          </nav>
        </aside>
        <div className="space-y-6">
          {clauses.map(([title, text], idx) => (
            <section key={title} id={`reg-${idx + 1}`} className="rounded-3xl border border-[#e3e7f3] bg-white p-8">
              <h2 className="text-2xl mb-3">{title}</h2>
              <p className="text-muted leading-8 text-sm">{text}</p>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

export function Register() {
  return (
    <>
      <PageHeading
        eyebrow="Faça parte"
        title="Portal de Cadastro"
        text="Escolha o seu perfil para acessar o sistema da AUNI ou enviar propostas."
      />
      <section className="shell section-space">
        <div className="register-grid">
          <article className="register-card">
            <GraduationCap size={42} />
            <h2>Sou aluno</h2>
            <p>Acesse o sistema oficial de matrículas e acompanhamento de alunos da AUNI.</p>
            <LinkButton href={studentPortal}>Acessar o sistema</LinkButton>
          </article>
          <article className="register-card">
            <Mail size={42} />
            <h2>Sou fornecedor</h2>
            <p>Consulte os editais vigentes e envie documentação para anuniaocontratacao@gmail.com.</p>
            <LinkButton href="/editais.php" secondary>Consultar editais</LinkButton>
          </article>
        </div>
      </section>
    </>
  );
}

export function StudentRedirect() {
  useEffect(() => {
    window.location.replace(studentPortal);
  }, []);
  return (
    <>
      <PageHeading eyebrow="Portal do Aluno" title="Acessando o sistema" />
      <section className="shell section-space">
        <p className="mb-6">
          Você será encaminhado para a plataforma de alunos da AUNI.
        </p>
        <LinkButton href={studentPortal}>Continuar para o sistema</LinkButton>
      </section>
    </>
  );
}

export function Supplier() {
  return (
    <>
      <PageHeading eyebrow="AUNI" title="Fornecedores e Editais" />
      <section className="shell section-space">
        <p className="mb-6">
          O recebimento de cotações prévias e documentos de habilitação é realizado pelo canal oficial{' '}
          <a className="underline" href="mailto:anuniaocontratacao@gmail.com">
            anuniaocontratacao@gmail.com
          </a>
          .
        </p>
        <LinkButton href="/editais.php">Consultar editais</LinkButton>
      </section>
    </>
  );
}

export function DefaultPage() {
  return (
    <>
      <PageHeading eyebrow="AUNI" title="Página padrão" />
      <section className="shell section-space">
        <p className="mb-6">
          Está tudo pronto! Acesse a página inicial da AUNI.
        </p>
        <LinkButton href="/index.html">Ir para a página inicial</LinkButton>
      </section>
    </>
  );
}

export function NotFound() {
  return (
    <>
      <PageHeading eyebrow="404" title="Página não encontrada" />
      <section className="shell section-space">
        <p className="mb-6">Não encontramos o endereço solicitado.</p>
        <LinkButton href="/index.html">Voltar para o início</LinkButton>
      </section>
    </>
  );
}
