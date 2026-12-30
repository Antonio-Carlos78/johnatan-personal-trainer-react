import React from "react";
import { ClipboardCheck, MonitorSmartphone, RefreshCw } from "lucide-react";

const perks = [
  { icon: ClipboardCheck, label: "Plano individual" },
  { icon: MonitorSmartphone, label: "Orientação online" },
  { icon: RefreshCw, label: "Ajuste de treino" },
];

export default function PerksMarquee() {
  return (
    <section className="perks" aria-label="Diferenciais do acompanhamento">
      <ul className="sr-only">
        {perks.map(({ label }) => (
          <li key={label}>{label}</li>
        ))}
      </ul>
      <div className="perks-viewport" aria-hidden="true">
        <div className="perks-track">
          {[0, 1].map((group) => (
            <ul className="perks-group" key={group}>
              {[0, 1, 2, 3].map((round) =>
                perks.map(({ icon: Icon, label }) => (
                  <li className="perks-item" key={`${round}-${label}`}>
                    <span className="perks-badge">
                      <Icon />
                    </span>
                    <span className="perks-label">{label}</span>
                    <span className="perks-sep">
                      <i />
                      <i />
                      <i />
                    </span>
                  </li>
                )),
              )}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
