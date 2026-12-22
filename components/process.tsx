import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Primeira conversa", description: "Você chama no WhatsApp, conta o seu momento e o que busca com o acompanhamento nutricional." },
  { number: "02", title: "Plano para a sua rotina", description: "A partir da sua história, da sua rotina e das suas necessidades, o plano alimentar é pensado para a sua realidade." },
  { number: "03", title: "Acompanhamento e ajustes", description: "O cuidado segue com revisões e ajustes ao longo do caminho, conforme a sua evolução e o seu momento." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como funciona<br /><em>o atendimento</em></h2>
        <p data-reveal>Atendimento em Manaus (AM), no Instituto Integralle, com foco em saúde da mulher e nutrição clínica, fito e oncológica funcional.</p>
      </div>
      <ol className={styles.steps} aria-label="Etapas do atendimento">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Agendar consulta <ArrowUpRight /></a>
    </section>
  );
}
