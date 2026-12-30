import React, { useEffect, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  ChartNoAxesCombined,
  ChevronDown,
  Dumbbell,
  Instagram,
  MessageCircle,
  Target,
} from "lucide-react";
import Header, { Brand } from "./components/Header";
import GoalPicker from "./components/GoalPicker";
import PerksMarquee from "./components/PerksMarquee";
import PlanGuide from "./components/PlanGuide";
import { profile, faqs, testimonials, assetPath } from "./data/content";
import { hasWhatsApp, track, whatsappLink } from "./contact";

const steps = [
  [
    Target,
    "Conversa inicial",
    "Você conta o que quer alcançar, onde treina e quanto tempo tem por semana. A gente define por onde começar.",
  ],
  [
    CalendarDays,
    "Seu plano de treino",
    "Organizo os exercícios, as séries e as repetições de cada dia de acordo com seu nível e os equipamentos disponíveis.",
  ],
  [
    ChartNoAxesCombined,
    "Ajustes na prática",
    "Você me conta o que funcionou e onde teve dificuldade. Com esse retorno, ajusto o treino para acompanhar sua evolução.",
  ],
];

function Hero({ selection, onApply }) {
  return (
    <section className="hero">
      <img
        className="cover"
        src={assetPath(profile.heroPhoto || "/gym.webp")}
        alt={profile.heroPhoto ? "Johnatan Bernardo" : ""}
        fetchpriority="high"
      />
      <div className="wrap">
        <div className="kicker">Personal trainer online</div>
        <h1>
          Treino feito
          <br />
          para <em>você.</em>
        </h1>
        <p>
          Ganhe força, melhore seu condicionamento ou volte a treinar com um plano que cabe na sua
          rotina e acompanhamento direto de Johnatan Bernardo.
        </p>
        <div className="actions">
          <PlanGuide selection={selection} onApply={onApply} />
          <a className="text-link" href="#planos" onClick={() => track("start_plan")}>
            Ver planos e valores <ArrowDown />
          </a>
        </div>
      </div>
      <div className="stripes" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </section>
  );
}

function Method() {
  return (
    <section id="metodo" className="wrap section">
      <div className="kicker">Como funciona</div>
      <div className="intro">
        <h2>
          Chega de treinar <em>no improviso.</em>
        </h2>
        <p>
          Você chega à academia sem saber o que fazer? Ou abandona o treino quando a semana aperta? Vamos
          planejar juntos uma rotina que você consiga manter.
        </p>
      </div>
      <div className="cards">
        {steps.map(([Icon, title, text], index) => (
          <article key={title}>
            <div className="step">
              <Icon /> 0{index + 1}
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="sobre" className="wrap section about">
      {profile.portrait ? (
        <img
          className="portrait"
          loading="lazy"
          src={assetPath(profile.portrait)}
          alt="Johnatan Bernardo, personal trainer"
        />
      ) : (
        <div className="monogram" aria-hidden="true">
          <span>JB</span>
          <Dumbbell />
        </div>
      )}
      <div>
        <div className="kicker">Quem vai te acompanhar</div>
        <h2>
          Sou Johnatan <em>Bernardo.</em>
        </h2>
        <p>
          Como personal trainer, meu trabalho começa ouvindo você. Quero saber como é seu dia, o que já
          tentou e o que costuma atrapalhar seus treinos.
        </p>
        <p>
          A partir daí, preparo seu plano e acompanho sua evolução. Se sua rotina mudar, a gente ajusta o
          treino juntos.
        </p>
        {profile.credentials && <p>{profile.credentials}</p>}
        {profile.cref && <p>CREF: {profile.cref}</p>}
        <a className="text-link" href="#planos">
          Conhecer o acompanhamento <ArrowRight />
        </a>
      </div>
    </section>
  );
}

function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="wrap section" id="alunos">
      <div className="kicker">Depoimentos</div>
      <h2>
        Quem treina <em>comigo.</em>
      </h2>
      <div className="cards">
        {testimonials.map(({ name, text, photo }) => (
          <figure key={name}>
            <blockquote>{text}</blockquote>
            <figcaption>
              {photo && <img loading="lazy" src={assetPath(photo)} width="52" height="52" alt="" />}
              {name}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="wrap section faq" id="duvidas">
      <div>
        <div className="kicker">Perguntas frequentes</div>
        <h2>
          Ficou com <em>dúvidas?</em>
        </h2>
      </div>
      <Accordion.Root
        type="single"
        collapsible
        onValueChange={(question) => {
          if (question) track("faq_open", { question });
        }}
      >
        {faqs.map(([question, answer]) => (
          <Accordion.Item key={question} value={question} className="faq-item">
            <Accordion.Header>
              <Accordion.Trigger>
                {question}
                <ChevronDown aria-hidden="true" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="faq-answer">
              <p>{answer}</p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}

function FloatingContact() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const sections = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) sections.add(target);
        else sections.delete(target);
      }
      setVisible(sections.size === 0);
    });
    document
      .querySelectorAll(".hero, #planos, .closing, footer")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    visible && (
      <a
        className="btn floating"
        href={whatsappLink("Olá, Johnatan! Quero saber mais sobre o acompanhamento online.")}
        target="_blank"
        rel="noreferrer"
        onClick={() => track("whatsapp_click", { location: "flutuante" })}
      >
        <MessageCircle /> Falar com Johnatan
      </a>
    )
  );
}

export default function App() {
  const [selection, setSelection] = useState({ goal: "", plan: "" });
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          track(entry.target.id === "planos" ? "view_plans" : "view_testimonials");
          observer.unobserve(entry.target);
        }
    });
    document.querySelectorAll("#planos, #alunos").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return (
    <div id="inicio">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero selection={selection} onApply={setSelection} />
        <PerksMarquee />
        <Method />
        <Testimonials />
        <About />
        <GoalPicker selection={selection} onApply={setSelection} />
        <FAQ />
        <section className="closing">
          <h2>
            Como você quer <em>evoluir?</em>
          </h2>
          <a className="btn" href="#objetivo">
            Escolher meu objetivo <ArrowRight />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <small>© {new Date().getFullYear()} Johnatan Bernardo</small>
        {profile.instagram && (
          <a className="text-link" href={profile.instagram} target="_blank" rel="noreferrer">
            <Instagram /> Instagram
          </a>
        )}
      </footer>
      {hasWhatsApp && <FloatingContact />}
    </div>
  );
}
