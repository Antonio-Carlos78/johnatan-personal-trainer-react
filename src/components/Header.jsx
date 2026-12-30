import React, { useEffect, useRef, useState } from "react";
import { scroll } from "motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { testimonials, assetPath } from "../data/content";

export function Brand() {
  return (
    <a className="brand" href="#inicio">
      <img src={assetPath("/jb.svg")} alt="" width="42" height="42" />
      <span>
        Johnatan Bernardo<small>Personal Trainer</small>
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const progress = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    return scroll((fraction) => {
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
      const section = sections.find((item) => {
        const { top, bottom } = item.getBoundingClientRect();
        const marker = Math.max(100, window.innerHeight * 0.3);
        return top <= marker && bottom > marker;
      });
      setActive(section?.id || "");
    });
  }, []);
  const links = [
    ["metodo", "Como funciona"],
    ...(testimonials.length ? [["alunos", "Alunos"]] : []),
    ["sobre", "Sobre mim"],
    ["planos", "Planos e valores"],
    ["duvidas", "Dúvidas"],
  ];
  return (
    <header
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(event) => {
          if (event.target.closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <button
          ref={toggle}
          className="toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Principal" className={open ? "open" : ""}>
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
          <a className="btn" href="#objetivo">
            Quero começar <ArrowUpRight />
          </a>
        </nav>
      </div>
      <div aria-hidden="true" className="scroll-progress" ref={progress} />
    </header>
  );
}
