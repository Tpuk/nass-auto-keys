import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cases, servicesPages } from "@/lib/site";

type PageProps = { params: Promise<{ service: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return servicesPages.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service } = await params;
  const data = servicesPages.find((item) => item.slug === service);
  if (!data) return {};
  const title = `${data.title} | Nass Auto Keys`;
  return {
    title,
    description: data.description,
    alternates: { canonical: `/${data.slug}` },
    openGraph: {
      title, description: data.description, url: `/${data.slug}`,
      locale: "bg_BG", type: "website", siteName: "Nass Auto Keys"
    }
  };
}

export default async function ServicePage({ params }: PageProps) {
  const { service } = await params;
  const data = servicesPages.find((item) => item.slug === service);
  if (!data) notFound();
  const relatedCase = cases.find((item) => item.service === service);
  return (
    <>
      <nav className="nav">
        <div className="container nav-inner">
          <a className="logo" href="/" aria-label="Nass Auto Keys – начало">
            <img className="logo-img" src="/nass-auto-keys-logo.jpg" alt="Nass Auto Keys лого" />
            <span>Nass Auto Keys <small>Автоключар • Стара Загора</small></span>
          </a>
          <div className="nav-links">
            <a href="/#services">Всички услуги</a>
            <a href="/#request">Запитване</a>
            <a href="/#contacts">Контакти</a>
          </div>
          <a className="btn btn-primary" href="tel:+359878441442">Обади се</a>
        </div>
      </nav>
      <main>
        <header className="hero service-hero">
          <div className="container hero-grid">
            <div>
              <a className="text-link" href="/#services">← Всички услуги</a>
              <h1>{data.title}</h1>
              <p className="lead">{data.intro}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="/#request-form">Изпрати запитване</a>
                <a className="btn btn-outline" href="tel:+359878441442">0878 441 442</a>
              </div>
            </div>
            <figure className="service-image">
              <img src={data.image} alt={data.imageAlt} />
              <figcaption className="muted">Снимка от галерията: {data.imageAlt}.</figcaption>
            </figure>
          </div>
        </header>
        <section className="section">
          <div className="container grid grid-2">
            <article className="card">
              <h2>Как можем да помогнем</h2>
              <ul className="list">
                {data.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
            <article className="card">
              <h2>Запитване и оферта</h2>
              <p className="muted">{data.details}</p>
              <a className="btn btn-primary" href="/#request-form">Получете оферта</a>
              <p className="muted">Телефон: <a href="tel:+359878441442">0878 441 442</a><br />Имейл: <a href="mailto:autokeys.stz@gmail.com">autokeys.stz@gmail.com</a></p>
            </article>
          </div>
        </section>
        {relatedCase && (
          <section className="section" style={{ background: "var(--bg2)" }}>
            <div className="container">
              <h2>Реален случай от практиката</h2>
              <article className="card">
                <h3>{relatedCase.title}</h3>
                <p className="muted">{relatedCase.problem}</p>
                <p><b>Резултат:</b> {relatedCase.result}</p>
              </article>
            </div>
          </section>
        )}
        <section className="section">
          <div className="container">
            <h2>Други услуги</h2>
            <div className="grid grid-3">
              {servicesPages.filter((item) => item.slug !== service).map((item) => (
                <a key={item.slug} className="card link-card" href={`/${item.slug}`}>
                  <h3>{item.label}</h3>
                  <p className="muted">{item.summary}</p>
                  <span className="text-link">Виж услугата →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span><b>Nass Auto Keys</b> • ул. Братя Жекови 62, вх. Г, Стара Загора</span>
          <span><a href="/">Начална страница</a> • <a href="/#contacts">Контакти</a> • <a href="tel:+359878441442">0878 441 442</a></span>
        </div>
      </footer>
    </>
  );
}
