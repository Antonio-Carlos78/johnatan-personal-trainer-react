import React, { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { assessment, formatPrice, goals, plans } from "../data/content";
import { track } from "../contact";

const choices = [...plans, { ...assessment, intent: "Fazer só uma avaliação" }];

export default function PlanGuide({ selection, onApply }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState(selection);
  const title = useRef(null);
  const applied = useRef(false);
  const first = step === 1;

  function changeStep(next) {
    setStep(next);
    requestAnimationFrame(() => title.current?.focus());
  }

  function apply() {
    onApply(draft);
    track("select_goal", { goal: draft.goal });
    track("select_plan", { plan: draft.plan, source: "guia" });
    applied.current = true;
    setOpen(false);
  }

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        if (value) {
          setStep(1);
          setDraft(selection);
          applied.current = false;
          track("guide_open");
        }
        setOpen(value);
      }}
    >
      <Dialog.Trigger className="btn">
        Encontrar meu plano <ArrowRight />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="guide-overlay" />
        <Dialog.Content
          className="guide"
          onCloseAutoFocus={(event) => {
            if (!applied.current) return;
            event.preventDefault();
            const picker = document.getElementById("mensagem");
            picker.focus({ preventScroll: true });
            picker.scrollIntoView({ block: "center" });
          }}
        >
          <div className="guide-top">
            <div className="kicker">Passo {step} de 2</div>
            <Dialog.Close aria-label="Fechar guia">
              <X />
            </Dialog.Close>
          </div>
          <div className="guide-progress" aria-hidden="true">
            <span style={{ width: `${step * 50}%` }} />
          </div>
          <Dialog.Title ref={title} tabIndex={-1}>
            {first ? "Qual é seu objetivo?" : "O que faz sentido agora?"}
          </Dialog.Title>
          <Dialog.Description>
            {first
              ? "Escolha sua prioridade para personalizar a mensagem."
              : `Objetivo: ${draft.goal.toLowerCase()}. Os valores são totais.`}
          </Dialog.Description>
          <RadioGroup.Root
            key={step}
            className="guide-options"
            aria-label={first ? "Objetivo" : "Duração e preço"}
            value={first ? draft.goal : draft.plan}
            onValueChange={(value) => setDraft({ ...draft, [first ? "goal" : "plan"]: value })}
          >
            {first
              ? goals.map((goal) => (
                  <RadioGroup.Item key={goal} value={goal}>
                    {goal}
                    <RadioGroup.Indicator>
                      <Check size={18} />
                    </RadioGroup.Indicator>
                  </RadioGroup.Item>
                ))
              : choices.map((item) => (
                  <RadioGroup.Item key={item.name} value={item.name}>
                    <span>
                      {item.intent}
                      <small>
                        {item.name} · {formatPrice(item.price)}
                      </small>
                    </span>
                    <RadioGroup.Indicator>
                      <Check size={18} />
                    </RadioGroup.Indicator>
                  </RadioGroup.Item>
                ))}
          </RadioGroup.Root>
          <div className="guide-actions">
            {!first && (
              <button className="text-link" onClick={() => changeStep(1)}>
                <ArrowLeft /> Voltar
              </button>
            )}
            <button
              className="btn"
              disabled={first ? !draft.goal : !draft.plan}
              onClick={first ? () => changeStep(2) : apply}
            >
              {first ? "Continuar" : "Ver mensagem"} <ArrowRight />
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
