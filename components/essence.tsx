import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Saúde da mulher", detail: "Um olhar para as diferentes fases e necessidades da mulher, considerando rotina, história e momento de vida.", Icon: LeafIcon },
  { title: "Nutrição clínica e fito funcional", detail: "A alimentação pensada de forma clínica e funcional, com a fitoterapia como parte do cuidado quando faz sentido para o caso.", Icon: MotionIcon },
  { title: "Nutrição oncológica funcional", detail: "Acompanhamento nutricional voltado a quem vive o contexto oncológico, caminhando junto ao cuidado da equipe de saúde.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Nutrição com<br />olhar <em>integral.</em></h2>
          <p className={styles.note} data-reveal>A proposta é olhar para a alimentação como parte do cuidado com a saúde — sem promessas milagrosas e respeitando o momento de cada pessoa.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
