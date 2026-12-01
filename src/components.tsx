import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowUpRight,
  Menu,
  X,
  Mail,
  MapPin,
  Plus,
} from 'lucide-react';
import { institution, navigation, projects } from './content';
import { resolveAuniPath } from './paths';

export function LinkButton({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <a
      className={`button ${secondary ? 'button-secondary' : 'button-primary'}`}
      href={resolveAuniPath(href)}
    >
      {children}
      <ArrowUpRight size={19} aria-hidden="true" />
    </a>
  );
}
export function Photo({
  name,
  alt,
  className = '',
  eager = false,
}: {
  name: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${resolveAuniPath(`/assets/optimized/${name}-640.webp`)} 640w, ${resolveAuniPath(`/assets/optimized/${name}-1280.webp`)} 1280w`}
        sizes="(max-width: 700px) 100vw, 50vw"
      />
      <img
        src={resolveAuniPath(`/assets/img/${name}.jpg`)}
        alt={alt}
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
export function Connection({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M36 90C36 20 144 20 144 90S36 160 36 90Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M90 36C160 36 160 144 90 144S20 36 90 36Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="m36 90 54-54 54 54-54 54-54-54Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      {[
        [36, 90],
        [90, 36],
        [144, 90],
        [90, 144],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="13"
          fill={i % 2 ? '#e1059d' : '#c3a526'}
        />
      ))}
      <circle cx="90" cy="90" r="10" fill="#74d4fd" />
    </svg>
  );
}
export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return (
    <>
      <a href="#main" className="skip-link">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="shell header-inner">
          <a
            href={resolveAuniPath('/index.html')}
            className="brand"
            aria-label="AUNI — página inicial"
          >
            <img
              src={resolveAuniPath('/assets/img/logo-auni.jpg')}
              alt="AUNI — Associação Nacional União"
              width="616"
              height="242"
            />
          </a>
          <nav
            id="main-navigation"
            className={`navigation ${open ? 'is-open' : ''}`}
            aria-label="Navegação principal"
          >
            {navigation.map(([label, url]) => (
              <a
                key={url}
                href={resolveAuniPath(url)}
                aria-current={
                  path === url || (path === '/' && url === '/index.html') || (url === '/editais.php' && path === '/editais.html')
                    ? 'page'
                    : undefined
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a
              href={resolveAuniPath('/cadastrese.html')}
              className="header-register"
              aria-current={path === '/cadastrese.html' ? 'page' : undefined}
            >
              Cadastre-se <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              ref={toggle}
              className="menu-toggle"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="main-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <a href={resolveAuniPath('/index.html')}>
            <img
              className="footer-logo"
              src={resolveAuniPath('/assets/img/logo-auni.jpg')}
              width="616"
              height="242"
              alt="AUNI — Associação Nacional União"
            />
          </a>
          <p className="mt-5 max-w-xs text-sm leading-7">
            Associação Nacional União — AUNI.
          </p>
          <p className="mt-3 text-xs opacity-75">
            CNPJ {institution.cnpj} · Tel.: {institution.telefone}
          </p>
        </div>
        <div>
          <h2>Explore a AUNI</h2>
          <div className="grid grid-cols-2 gap-x-7 gap-y-3">
            {navigation.slice(1).map(([label, url]) => (
              <a href={resolveAuniPath(url)} key={url}>
                {label}
              </a>
            ))}
            <a href={resolveAuniPath('/publicacoes.html')}>Publicações</a>
            <a href={resolveAuniPath('/privacidade.html')}>Privacidade (LGPD)</a>
            <a href={resolveAuniPath('/regulamento.html')}>Regulamento</a>
          </div>
        </div>
        <div>
          <h2>Vamos conversar?</h2>
          <a
            className="flex items-center gap-3"
            href="mailto:contato@anuniao.com.br"
          >
            <Mail size={18} />
            contato@anuniao.com.br
          </a>
          <p className="mt-5 flex items-start gap-3 leading-6">
            <MapPin className="shrink-0" size={18} />
            <span>
              Rua Rio Grande do Norte, 1436
              <br />
              Sala 813/410, Savassi
              <br />
              Belo Horizonte, MG · CEP 30130-138
            </span>
          </p>
        </div>
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} Associação Nacional União — AUNI. Todos os direitos reservados.</p>
        <span>Conhecimento que conecta. União que transforma.</span>
      </div>
    </footer>
  );
}
export function PageHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="page-heading">
      <div className="shell relative">
        <p className="eyebrow">{eyebrow}</p>
        <h1>
          {title}
          <span className="text-pink">.</span>
        </h1>
        {text && <p className="page-intro">{text}</p>}
        <Connection className="page-connection" />
      </div>
    </section>
  );
}
export function ProjectCards({ detail = false }: { detail?: boolean }) {
  return (
    <div className="grid gap-7 md:grid-cols-3">
      {projects.map((project, i) => (
        <article
          key={project.title}
          id={`projeto-${i + 1}`}
          className="project-card"
        >
          <div className="project-image">
            <Photo name={project.image} alt={project.title} />
            <span className={`category category-${i}`}>{project.category}</span>
          </div>
          <div className="pt-6">
            <h3>{project.title}</h3>
            <p className="mt-3 text-muted leading-7">
              {detail ? project.detail : project.text}
            </p>
            {!detail && (
              <a
                className="text-link mt-5"
                href={resolveAuniPath(`/projetos.html#projeto-${i + 1}`)}
              >
                Conheça o projeto <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (selected !== null && !dialog.current?.open) dialog.current?.showModal();
  }, [selected]);
  const close = () => {
    dialog.current?.close();
    setSelected(null);
    previousFocus.current?.focus();
  };
  return (
    <>
      <div className="gallery-grid">
        {[1, 2, 3, 4].map((number) => (
          <button
            key={number}
            className="gallery-item group"
            aria-label={`Ampliar imagem ${number} da galeria AUNI`}
            onClick={(e) => {
              previousFocus.current = e.currentTarget;
              setSelected(number);
            }}
          >
            <Photo
              name={`galeria-0${number}`}
              alt={`Imagem ${number} do acervo AUNI`}
            />
            <span className="gallery-zoom">
              <Plus size={22} />
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Imagem ampliada da galeria AUNI"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button
          onClick={close}
          autoFocus
          aria-label="Fechar imagem ampliada"
          className="lightbox-close"
        >
          <X />
        </button>
        {selected && (
          <img
            src={resolveAuniPath(`/assets/img/galeria-0${selected}.jpg`)}
            alt={`Imagem ${selected} do acervo AUNI ampliada`}
          />
        )}
      </dialog>
    </>
  );
}
export function InlineNotice({ children }: { children: ReactNode }) {
  return <p className="inline-notice">{children}</p>;
}
