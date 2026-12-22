import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutGilmara } from "@/components/about-gilmara";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram, WhatsappIcon } from "@/components/icons";
import { site, bookingLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Manaus · AM",
    title: "Instituto Integralle",
    text: "Atendimento no Instituto Integralle, no Dom Pedro I, em Manaus (AM). Agende pelo WhatsApp.",
    cta: "Agendar no Instituto Integralle",
    href: bookingLink("presencial"),
    Icon: WhatsappIcon,
  },
  {
    label: "Agendamento",
    title: "Pelo WhatsApp",
    text: "Chame no WhatsApp, conte o seu momento e combine o melhor horário e formato de atendimento para você.",
    cta: "Chamar no WhatsApp",
    href: bookingLink(),
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutGilmara />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / CONSULTA</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Agende sua <em>consulta</em></h2>
              <p data-reveal>Agende pelo WhatsApp e combine o atendimento no Instituto Integralle, em Manaus, do jeito que combina com a sua rotina.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image src="/images/gilmara-editorial.jpg" alt="Gilmara Braga Bentes sorrindo em seu consultório, de blusa rosa, ao lado do notebook" fill sizes="(max-width: 700px) 100vw, 52vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">Comer também é cuidado:<br />nutrição para <em>cada fase.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">GILMARA BRAGA BENTES · NUTRICIONISTA EM MANAUS</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Chame a Gilmara no WhatsApp e conte o seu momento: saúde da mulher, nutrição clínica e fito funcional ou oncológica funcional.</p>
            <a className="button button-light" href={bookingLink()} target="_blank" rel="noopener noreferrer">
              Agendar consulta <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={site.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon /> {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">GILMARA BRAGA</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={bookingLink()} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta com Gilmara Braga Bentes pelo WhatsApp">
        <WhatsappIcon /><span>Vamos conversar</span>
      </a>
      <MotionDirector />
    </>
  );
}
