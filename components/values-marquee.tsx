import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>SAÚDE DA MULHER</span><LeafIcon />
      <span>NUTRIÇÃO CLÍNICA E FITO FUNCIONAL</span><LeafIcon />
      <span>ONCOLÓGICA FUNCIONAL</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
