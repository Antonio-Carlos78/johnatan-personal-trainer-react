import React, { useEffect, useState } from "react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { ArrowRight, Check, Copy, MessageCircle } from "lucide-react";
import { assessment, benefits, formatPrice, goals, plans } from "../data/content";
import { hasWhatsApp, track, whatsappLink } from "../contact";

const options = [...plans, assessment];

export default function GoalPicker({ selection, onApply }) {
  const { goal, plan } = selection;
  const [mode, setMode] = useState("total");
  const monthly = mode === "monthly";
  const [status, setStatus] = useState("");
  useEffect(() => setStatus(""), [selection]);
  const selected = options.find((item) => item.name === plan);
  const interest =
    selected === assessment
      ? `Quero agendar uma avaliação avulsa de ${formatPrice(assessment.price)}. Quais são os horários disponíveis?`
      : selected
        ? `Tenho interesse no plano ${selected.name.toLowerCase()} de ${formatPrice(selected.price)}. Como faço para começar?`
        : "Pode me ajudar a escolher um plano de acompanhamento online?";
  const message = `Olá, Johnatan! ${goal ? `Meu objetivo é ${goal.toLowerCase()}. ` : ""}${interest}`;

  function choosePlan(name) {
    onApply({ ...selection, plan: name });
    track("select_plan", { plan: name || "indeciso" });
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setStatus("Mensagem copiada.");
      track("copy_message");
    } catch {
      setStatus("Selecione o texto acima e copie a mensagem manualmente.");
    }
  }

  return (
    <section id="planos" className="section plans">
      <div className="wrap">
        <div className="kicker">Acompanhamento online</div>
        <div className="plan-heading">
          <h2>
            Escolha <em>seu plano.</em>
          </h2>
          <RadioGroup.Root
            className="price-mode"
            aria-label="Comparar preços por"
            orientation="horizontal"
            value={mode}
            onValueChange={(value) => {
              setMode(value);
              track("compare_prices", { mode: value });
            }}
          >
            <RadioGroup.Item value="total">Valor total</RadioGroup.Item>
            <RadioGroup.Item value="monthly">Média mensal</RadioGroup.Item>
          </RadioGroup.Root>
        </div>
        <p>
          Todos os planos incluem o mesmo acompanhamento. Você escolhe por quanto tempo quer treinar
          comigo.
        </p>
        <div className="cards pricing">
          {plans.map((item) => (
            <article
              key={item.name}
              className={item.featured ? "featured" : ""}
              data-selected={item === selected}
            >
              <div className="plan-heading">
                <h3>{item.name}</h3>
                {item === selected ? (
                  <span>Selecionado</span>
                ) : (
                  item.featured && <span>Recomendado</span>
                )}
              </div>
              <div className="price" key={mode}>
                {formatPrice(monthly ? item.price / item.months : item.price)}
                {monthly && <small>/mês</small>}
              </div>
              <small>
                {monthly
                  ? `${item.months} ${item.months === 1 ? "mês" : "meses"} · total de ${formatPrice(item.price)}`
                  : item.months === 1
                    ? "Por 1 mês"
                    : `Por ${item.months} meses · média de ${formatPrice(item.price / item.months)}/mês`}
              </small>
              <ul>
                {benefits.map((benefit) => (
                  <li key={benefit}>
                    <Check size={17} aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <a className="btn" href="#objetivo" onClick={() => choosePlan(item.name)}>
                Escolher {item.name.toLowerCase()} <ArrowRight />
              </a>
            </article>
          ))}
        </div>
        <div className="assessment">
          <div>
            <h3>
              {assessment.name} <em>· {formatPrice(assessment.price)}</em>
            </h3>
            <p>Sem prescrição de treino e sem acompanhamento.</p>
          </div>
          <a className="text-link" href="#objetivo" onClick={() => choosePlan(assessment.name)}>
            Quero uma avaliação <ArrowRight />
          </a>
        </div>
        <div className="picker" id="objetivo" tabIndex={-1}>
          <div>
            <fieldset>
              <legend>Qual é seu principal objetivo?</legend>
              <div className="choices">
                {goals.map((item) => (
                  <label key={item}>
                    <input
                      type="radio"
                      name="objetivo"
                      checked={goal === item}
                      onChange={() => {
                        onApply({ ...selection, goal: item });
                        track("select_goal", { goal: item });
                      }}
                    />
                    <span>
                      {item}
                      <Check size={17} />
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="select">
              Opção de interesse
              <select value={plan} onChange={(event) => choosePlan(event.target.value)}>
                <option value="">Quero ajuda para escolher</option>
                {options.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} · {formatPrice(item.price)}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="message" id="mensagem" tabIndex={-1}>
            <h3>Sua mensagem para Johnatan</h3>
            <p aria-live="polite">{message}</p>
            {hasWhatsApp ? (
              <a
                className="btn"
                href={whatsappLink(message)}
                target="_blank"
                rel="noreferrer"
                onClick={() => track("whatsapp_click", { location: "objetivo" })}
              >
                <MessageCircle /> Continuar no WhatsApp
              </a>
            ) : (
              <button className="btn" onClick={copyMessage}>
                {status === "Mensagem copiada." ? (
                  <>
                    <Check /> Mensagem copiada
                  </>
                ) : (
                  <>
                    <Copy /> Copiar mensagem
                  </>
                )}
              </button>
            )}
            <small role="status">
              {status ||
                (hasWhatsApp
                  ? "Você pode editar a mensagem antes de enviar."
                  : "O contato direto ainda não está disponível. Você pode salvar a mensagem para depois.")}
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
