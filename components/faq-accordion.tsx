"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para começar?",
    answer:
      "Chame no WhatsApp pelo botão desta página, conte o seu momento e o que busca com o acompanhamento. A partir daí, vocês combinam o agendamento.",
  },
  {
    question: "Quais são os focos da Gilmara?",
    answer:
      "Saúde da mulher, nutrição clínica e fito funcional e nutrição oncológica funcional. Ela também é nutricionista da FCECON/AM.",
  },
  {
    question: "Onde é o atendimento?",
    answer:
      "Em Manaus (AM), no Instituto Integralle, no Dom Pedro I. Horários e formato do atendimento são combinados pelo WhatsApp.",
  },
  {
    question: "A alimentação substitui o tratamento oncológico?",
    answer:
      "Não. O acompanhamento nutricional caminha junto ao cuidado da equipe de saúde e não substitui o tratamento nem as orientações médicas.",
  },
  {
    question: "Onde encontro a Gilmara no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>, com conteúdos sobre alimentação, saúde da mulher e cuidado oncológico.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
