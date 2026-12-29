/** Fonte única dos dados da marca, extraídos do site anterior. Pendências em AGENTS.md. */
export type ServiceId = "tela" | "bateria" | "conector" | "limpeza" | "sistema";
export type RegionId = "sobradinho" | "planaltina";

export const site = {
  name: "IsoProCell",
  city: "Distrito Federal",
  instagram: "https://www.instagram.com/isoprocell/",
  handle: "@isoprocell",
};

export type Service = { id: ServiceId; name: string; price: string | null; scope: string; forWhom: string; details: string[] };

export const services: Service[] = [
  {
    id: "tela", name: "Troca de tela", price: "R$ 150",
    scope: "Substituição do conjunto frontal por tela de alta qualidade, com garantia.",
    forWhom: "Vidro trincado, manchas na imagem, faixas ou toque que falha.",
    details: ["Película de brinde aplicada na entrega", "Peça selecionada para o seu modelo"],
  },
  {
    id: "bateria", name: "Troca de bateria", price: "R$ 80",
    scope: "Retirada da bateria gasta e instalação de uma homologada.",
    forWhom: "Carga que não chega ao fim do dia ou aparelho que desliga sozinho.",
    details: ["Bateria homologada", "Teste de carga antes de devolver"],
  },
  {
    id: "conector", name: "Conector de carga", price: "R$ 60",
    scope: "Limpeza ou troca do conector, conforme o que o diagnóstico mostrar.",
    forWhom: "Cabo frouxo, carga que vai e volta ou aparelho que não carrega.",
    details: ["Limpeza primeiro, troca se for preciso", "Conferência com cabo e carregador"],
  },
  {
    id: "limpeza", name: "Limpeza técnica", price: "R$ 40",
    scope: "Higienização interna e externa, com o aparelho aberto.",
    forWhom: "Som abafado, poeira na câmera ou uso diário em ambiente pesado.",
    details: ["Parte interna e externa", "Ajuda a prolongar a vida útil"],
  },
  {
    id: "sistema", name: "Sistema e dados", price: null,
    scope: "Atualização, recuperação de dados e otimização do software.",
    forWhom: "Lentidão, travamento, falta de espaço ou arquivos que sumiram.",
    details: ["Orçamento conforme o caso", "Diagnóstico antes de qualquer alteração"],
  },
];

export const method = [
  {
    index: "01.1", label: "No local", title: "O balcão é a sua casa",
    common: "Deixar o celular na loja, voltar outro dia e passar esse tempo sem banco, trabalho e família.",
    here: "O carro leva a bancada até você. O reparo acontece onde o aparelho está. Se preferir, buscamos e entregamos.",
  },
  {
    index: "01.2", label: "Combinado", title: "O valor vem antes do carro",
    common: "Descobrir o preço depois que o aparelho já está aberto.",
    here: "Você informa o defeito e recebe o orçamento. Metade confirma a visita, e aí o carro sai.",
  },
  {
    index: "01.3", label: "À vista", title: "Nada acontece escondido",
    common: "O celular some atrás de uma porta e volta com uma explicação curta.",
    here: "Você acompanha o deslocamento em tempo real e o serviço de perto, com peça selecionada e garantia.",
  },
] as const;

export const route = [
  { name: "Mensagem", text: "Você conta o defeito e diz em que região está." },
  { name: "Orçamento", text: "Aprovado o valor, 50% confirma a visita e você envia a localização exata." },
  { name: "Deslocamento", text: "O carro sai, e você acompanha o trajeto em tempo real." },
  { name: "Reparo", text: "O serviço é feito no local, no carro equipado." },
  { name: "Entrega", text: "Aparelho testado e de volta na sua mão. Na troca de tela, a película é brinde." },
] as const;

export const regions = [
  { id: "sobradinho", name: "Sobradinho", tech: "Gustavo", whatsapp: "61994121708", phone: "(61) 99412-1708", coords: "15,6586° S  47,7981° O", x: 240, y: 174, path: "M58 477 C80 400 130 345 165 290 C190 250 205 205 240 174" },
  { id: "planaltina", name: "Planaltina", tech: "Murillo", whatsapp: "61996544168", phone: "(61) 99654-4168", coords: "15,6108° S  47,6535° O", x: 552, y: 67, path: "M58 477 C80 400 130 345 165 290 C190 250 205 205 240 174 C310 122 420 130 552 67" },
] as const satisfies readonly { id: RegionId; [k: string]: unknown }[];

export const modes = ["No local", "Busca e entrega"] as const;

export type Order = { service: ServiceId | null; region: RegionId; mode: string; device: string; name: string; issue: string };

export function buildMessage(o: Order) {
  const s = services.find((x) => x.id === o.service);
  const r = regions.find((x) => x.id === o.region)!;
  return [
    `Olá, ${r.tech}. Quero abrir um chamado.`,
    "",
    `Serviço: ${s ? s.name : "Preciso de diagnóstico"}`,
    `Estimativa: ${s?.price ? `a partir de ${s.price}` : "sob orçamento"}`,
    `Aparelho: ${o.device.trim()}`,
    `Atendimento: ${o.mode}`,
    `Região: ${r.name} - DF`,
    `Nome: ${o.name.trim()}`,
    o.issue.trim() ? `Defeito: ${o.issue.trim()}` : null,
  ].filter((l) => l !== null).join("\n");
}

export const whatsappUrl = (number: string, text: string) => `https://wa.me/55${number}?text=${encodeURIComponent(text)}`;
