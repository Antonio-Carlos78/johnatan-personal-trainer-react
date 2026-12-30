// Imagens: coloque os arquivos em public/ e informe caminhos como "/johnatan.webp".
export const profile = {
  whatsapp: "", // código do país + DDD + número, só dígitos
  instagram: "", // URL completa
  site: "", // URL pública, ex.: https://seudominio.com.br
  heroPhoto: "",
  portrait: "",
  credentials: "",
  cref: "",
};

export function assetPath(path) {
  if (!path || /^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export const testimonials = [
  // { name: "", text: "", photo: "" },
];

export const plans = [
  { name: "Mensal", months: 1, price: 250, intent: "Experimentar por um mês" },
  {
    name: "Trimestral",
    months: 3,
    price: 500,
    featured: true,
    intent: "Criar uma rotina em três meses",
  },
  { name: "Semestral", months: 6, price: 1000, intent: "Planejar os próximos seis meses" },
];

export const benefits = [
  "Acompanhamento 100% online",
  "Acesso exclusivo ao aplicativo",
  "Cronograma e treinos",
  "Orientações alimentares",
  "Avaliações",
];

export const assessment = { name: "Avaliação avulsa", price: 100 };

export function formatPrice(value) {
  return `R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

export const goals = [
  "Ganhar massa muscular",
  "Emagrecer",
  "Melhorar o condicionamento",
  "Ganhar força",
  "Voltar a treinar",
  "Começar do zero",
];

export const faqs = [
  [
    "Preciso ter experiência na academia?",
    "Não. Se você está começando, o plano leva em conta o que já consegue fazer e o tempo que tem para treinar.",
  ],
  [
    "Posso treinar em casa?",
    "Depende do seu objetivo e do espaço disponível. Na conversa inicial, conte onde pretende treinar e quais equipamentos tem à disposição.",
  ],
  [
    "Quantas vezes por semana preciso treinar?",
    "A frequência é definida de acordo com sua disponibilidade, seu nível e seu objetivo. Comece pensando em quantos dias consegue reservar de forma consistente.",
  ],
  [
    "Como o treino é ajustado?",
    "Você conta como foram os treinos, quais exercícios trouxeram dificuldades e o que mudou na rotina. Essas informações orientam os próximos ajustes.",
  ],
  [
    "Quanto custa o acompanhamento?",
    `Os valores totais são: ${plans.map((item) => `${item.name.toLowerCase()} por ${formatPrice(item.price)}`).join(", ")}. A avaliação avulsa custa ${formatPrice(assessment.price)} e não inclui prescrição de treino nem acompanhamento.`,
  ],
];
