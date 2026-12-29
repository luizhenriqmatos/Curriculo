import { copy, links, type Locale } from "@/content/portfolio";

function ExternalArrow() {
  return <svg className="external-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

function External({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className}>{children} <ExternalArrow /></a>;
}

export default function Portfolio({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const evidenceLinks = [links.round1, links.round1Code, links.round1CI, links.round1Roadmap, links.round1Case];
  return (
    <>
      <a href="#main" className="skip">{t.skip}</a>
      <header className="header">
        <a className="wordmark" href={locale === "pt" ? "/pt/" : "/"}>LM<span>.</span></a>
        <nav aria-label={locale === "pt" ? "Navegação principal" : "Main navigation"}>
          {t.nav.map((label, i) => <a key={label} href={["#work", "#focus", "#contact"][i]}>{label}</a>)}
        </nav>
        <div className="languages" aria-label={locale === "pt" ? "Idioma" : "Language"}>
          <a href="/en/" lang="en" hrefLang="en" aria-current={locale === "en" ? "page" : undefined}>EN</a>
          <span aria-hidden="true">/</span>
          <a href="/pt/" lang="pt-BR" hrefLang="pt-BR" aria-current={locale === "pt" ? "page" : undefined}>PT</a>
        </div>
      </header>
      <main id="main" className="shell">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow"><span className="status-dot" /> {t.availability}</p>
            <p className="name">Luiz Henrique Matos</p>
            <h1 id="hero-title">{t.hero}</h1>
            <p className="intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="primary" href="#work">{t.workCta} <span aria-hidden="true">↓</span></a>
              <External href={links.github}>GitHub</External>
              <External href={links.linkedin}>LinkedIn</External>
            </div>
          </div>
          <aside className="hero-note">
            <p className="label">01 / {t.topic}</p>
            <a href="#round1" className="current-project"><span className="status-dot" />{t.note} <span aria-hidden="true">↓</span></a>
          </aside>
        </section>
        <section id="work" className="section" aria-labelledby="work-title">
          <div className="section-head">
            <p className="section-index">01 / {locale === "pt" ? "PROJETOS" : "WORK"}</p>
            <div><h2 id="work-title">{t.workHeading}</h2><p>{t.workDescription}</p></div>
          </div>
          <article id="round1" className="case featured" aria-labelledby="round1-title">
            <div className="case-top">
              <span className="label">01 / Round1</span>
              <span className="status"><span className="status-dot" />{t.roundStatus}</span>
            </div>
            <div className="case-main">
              <div>
                <h3 id="round1-title">{t.roundTitle}</h3>
                <p className="lead">{t.roundLead}</p>
                <p>{t.roundDescription}</p>
              </div>
              <figure className="flow">
                <figcaption>{t.flowCaption}</figcaption>
                <ol>{t.flow.map((step, i) => <li key={step}><span className="flow-number">0{i + 1}</span><span>{step}</span>{i < 3 && <span className="connector" aria-hidden="true">↓</span>}</li>)}</ol>
              </figure>
            </div>
            <div className="tags"><span>React</span><span>TypeScript</span><span>Supabase / PostgreSQL</span><span>IndexedDB</span><span>Whisper</span></div>
            <div className="role"><strong>{t.roleLabel}</strong><p>{t.roundRole}</p></div>
            <div className="decisions">
              <h4>{t.evidenceLabel}</h4>
              {t.decisions.map(([heading, desc]) => <div key={heading}><h5>{heading}</h5><p>{desc}</p></div>)}
            </div>
            <div className="limitation"><strong>{t.limitTitle}</strong><p>{t.limit}</p></div>
            <div className="evidence">
              {t.evidence.map((label, i) => <External key={label} href={evidenceLinks[i]}>{label}</External>)}
            </div>
          </article>
          <article className="case secondary" aria-labelledby="paygate-title">
            <div className="case-top"><span className="label">02 / PayGate</span><span className="status pending">{t.prototypeStatus}</span></div>
            <h3 id="paygate-title">{t.payTitle}</h3>
            <p className="lead">{t.payLead}</p><p>{t.payDescription}</p>
            <div className="evidence"><External href={links.paygate}>{t.payLink}</External></div>
          </article>
        </section>
        <section id="focus" className="section" aria-labelledby="focus-title">
          <div className="section-head"><p className="section-index">02 / {locale === "pt" ? "FOCO" : "FOCUS"}</p><div><h2 id="focus-title">{t.focusHeading}</h2><p>{t.focusDescription}</p></div></div>
          <div className="focus-list">{t.focus.map(([heading, desc], i) => <div key={heading}><span className="label">0{i + 1}</span><h3>{heading}</h3><p>{desc}</p></div>)}</div>
          <p className="learning-note">{t.learningNote}</p>
        </section>
        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <p className="section-index">03 / {locale === "pt" ? "CONTATO" : "CONTACT"}</p><h2 id="contact-title">{t.contactHeading}</h2><p>{t.contact}</p>
          <div className="hero-actions"><External href={links.linkedin} className="primary">LinkedIn</External><External href={links.github}>GitHub</External></div>
        </section>
      </main>
      <footer className="footer"><span>Luiz Henrique Matos</span><span>{t.foot}</span><a href="#main" aria-label={locale === "pt" ? "Voltar ao início" : "Back to top"}>↑</a></footer>
    </>
  );
}
