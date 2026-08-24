export type AwardGuide = {
  id: string;
  name: string;
  category: "impacto" | "equipe" | "maquina" | "pessoa" | "resultado";
  description: string;
  whatItRecognizes: string;
  sourceLabel: string;
};

/**
 * Textos introdutórios baseados nas descrições oficiais da FIRST Robotics Competition.
 * Os vencedores exibidos na página são calculados a partir dos registros disponíveis
 * no RoboHub e, por isso, são identificados como "registrados no RoboHub".
 */
export const FRC_AWARD_GUIDE: AwardGuide[] = [
  {
    id: "first-impact-award",
    name: "FIRST Impact Award",
    category: "impacto",
    description: "O FIRST Impact Award (antigo Chairman's Award) é a principal distinção da FIRST. Ele reconhece a equipe que melhor representa um modelo para outras equipes e demonstra, de forma sustentada, a missão da FIRST.",
    whatItRecognizes: "Impacto mensurável nos estudantes, na escola e na comunidade, especialmente em ações que ampliam o acesso, o interesse e a liderança em ciência e tecnologia. A avaliação dá atenção especial às realizações recentes, sem olhar apenas para o robô.",
    sourceLabel: "FIRST Robotics Competition — Awards",
  },
  {
    id: "engineering-inspiration-award",
    name: "Engineering Inspiration Award",
    category: "impacto",
    description: "Reconhece uma equipe que teve destaque ao ampliar o respeito e a valorização da engenharia dentro de sua escola ou organização e na comunidade.",
    whatItRecognizes: "Ações de STEM, divulgação, recrutamento, educação e iniciativas que mostram que engenharia e tecnologia podem transformar pessoas e comunidades.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "gracious-professionalism-award",
    name: "Gracious Professionalism Award",
    category: "equipe",
    description: "Reconhece uma demonstração excepcional dos valores da FIRST, especialmente respeito, espírito esportivo, colaboração e trabalho em conjunto.",
    whatItRecognizes: "Como a equipe compete, coopera e trata outras pessoas dentro e fora da arena — inclusive quando a competição está intensa.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "team-spirit-award",
    name: "Team Spirit Award",
    category: "equipe",
    description: "Celebra entusiasmo e espírito de equipe extraordinários, combinados com parceria e trabalho coletivo em favor dos objetivos da FIRST.",
    whatItRecognizes: "A energia da equipe, sua união, participação na competição, apoio a outras equipes e presença positiva na comunidade.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "rookie-all-star-award",
    name: "Rookie All-Star Award",
    category: "equipe",
    description: "Reconhece uma equipe estreante que demonstra uma parceria forte, uma base promissora e o propósito de inspirar estudantes por meio de ciência e tecnologia.",
    whatItRecognizes: "O começo de uma trajetória consistente: colaboração, aprendizagem, missão da FIRST e potencial para continuar crescendo.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "rising-all-star-award",
    name: "Rising All-Star Award",
    category: "equipe",
    description: "Reconhece uma equipe jovem que perseverou diante de desafios e demonstrou um futuro sustentável e promissor na FIRST.",
    whatItRecognizes: "Novos começos, crescimento e capacidade de superar dificuldades mantendo os valores de Gracious Professionalism e Coopertition.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "judges-award",
    name: "Judges' Award",
    category: "equipe",
    description: "É um reconhecimento criado pelos juízes quando uma equipe apresenta esforços, desempenho ou características únicas que merecem destaque.",
    whatItRecognizes: "Algo especial que chamou a atenção dos juízes e não se encaixa necessariamente nos critérios dos outros prêmios.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "autonomous-award",
    name: "Autonomous Award",
    category: "maquina",
    description: "Reconhece uma máquina que demonstra operação autônoma consistente, confiável e de alto desempenho durante as partidas.",
    whatItRecognizes: "Como o robô percebe o ambiente, se posiciona e executa tarefas sem depender de comandos humanos durante as ações autônomas.",
    sourceLabel: "FIRST Robotics Competition — Machine Attribute Awards",
  },
  {
    id: "creativity-award",
    name: "Creativity Award",
    category: "maquina",
    description: "Celebra um componente, conceito ou característica criativa do robô que melhora a estratégia de jogo e foi desenvolvido intencionalmente pela equipe.",
    whatItRecognizes: "Originalidade aplicada de forma prática: uma ideia diferente que realmente contribui para o desempenho do robô.",
    sourceLabel: "FIRST Robotics Competition — Machine Attribute Awards",
  },
  {
    id: "excellence-in-engineering-award",
    name: "Excellence in Engineering Award",
    category: "maquina",
    description: "Reconhece uma máquina que integra soluções de engenharia para que seus componentes trabalhem juntos de maneira eficiente.",
    whatItRecognizes: "Processo de engenharia, solução de problemas, integração entre sistemas e uma solução funcional e prática para o desafio da competição.",
    sourceLabel: "FIRST Robotics Competition — Machine Attribute Awards",
  },
  {
    id: "industrial-design-award",
    name: "Industrial Design Award",
    category: "maquina",
    description: "Celebra uma máquina que equilibra forma, função e estética usando princípios de design industrial.",
    whatItRecognizes: "Um robô elegante, eficiente, prático e visualmente bem resolvido como um conjunto — e não apenas um componente isolado.",
    sourceLabel: "FIRST Robotics Competition — Machine Attribute Awards",
  },
  {
    id: "innovation-in-control-award",
    name: "Innovation in Control Award",
    category: "maquina",
    description: "Reconhece uma solução inovadora de controle ou uma aplicação criativa de componentes elétricos, mecânicos ou de software para criar funções únicas no robô.",
    whatItRecognizes: "Inovação em controle integrada ao robô, à estratégia e às necessidades do jogo, com aplicação prática e confiável.",
    sourceLabel: "FIRST Robotics Competition — Machine Attribute Awards",
  },
  {
    id: "quality-award",
    name: "Quality Award",
    category: "maquina",
    description: "Reconhece a robustez da máquina tanto no conceito quanto na fabricação.",
    whatItRecognizes: "Qualidade de construção, fiação, acabamento, sistemas de fixação, redundância e capacidade de suportar as exigências da competição.",
    sourceLabel: "FIRST Robotics Competition — Machine Attribute Awards",
  },
  {
    id: "imagery-award",
    name: "Imagery Award in honor of Jack Kamen",
    category: "equipe",
    description: "Reconhece a integração visual marcante entre a máquina e a identidade da equipe, celebrando criatividade, arte e apresentação.",
    whatItRecognizes: "Um tema original e consistente que aparece no robô, uniforme, pit, mascote e demais elementos da equipe.",
    sourceLabel: "FIRST Robotics Competition — Team Attribute Awards",
  },
  {
    id: "woodie-flowers-award",
    name: "Woodie Flowers Award",
    category: "pessoa",
    description: "Reconhece mentores que lideram, inspiram, ensinam e capacitam estudantes por meio de comunicação excepcional na engenharia e no design.",
    whatItRecognizes: "A capacidade de um mentor de desenvolver pessoas, comunicar ideias e inspirar estudantes durante o processo de construção e aprendizagem.",
    sourceLabel: "FIRST Robotics Competition — Submitted Awards",
  },
  {
    id: "first-leadership-award",
    name: "FIRST Leadership Award",
    category: "pessoa",
    description: "Reconhece estudantes do ensino médio que se destacam por liderança, empreendedorismo, dedicação e contribuição para a missão da FIRST.",
    whatItRecognizes: "Liderança individual, impacto na equipe e comunidade, compromisso com os valores da FIRST e atuação em STEM. De 2010 a 2025, o prêmio era chamado Dean's List Award.",
    sourceLabel: "FIRST Robotics Competition — FIRST Leadership Award",
  },
];

const normalize = (name: string) => name
  .replace(/^Regional\s+/i, "")
  .replace(/^District\s+/i, "")
  .replace(/\s+sponsored by .+$/i, "")
  .replace(/\s+Finalist$/i, "")
  .replace(/\s+Friday$/i, "")
  .replace(/^Chairman's Award$/i, "FIRST Impact Award")
  .replace(/^Regional Chairman's Award$/i, "FIRST Impact Award")
  .replace(/^FIRST Dean's List Finalist Award.*$/i, "FIRST Leadership Award")
  .replace(/^Woodie Flowers Finalist Award.*$/i, "Woodie Flowers Award")
  .replace(/^Autonomous Award.*$/i, "Autonomous Award")
  .replace(/^Engineering Inspiration Award.*$/i, "Engineering Inspiration Award")
  .replace(/^Industrial Design Award.*$/i, "Industrial Design Award")
  .replace(/^Innovation in Control Award.*$/i, "Innovation in Control Award")
  .replace(/^Excellence in Engineering Award.*$/i, "Excellence in Engineering Award")
  .replace(/^Gracious Professionalism Award.*$/i, "Gracious Professionalism Award")
  .replace(/^Team Spirit Award.*$/i, "Team Spirit Award")
  .replace(/^Quality Award.*$/i, "Quality Award")
  .trim();

export function getAwardGuide(name: string) {
  const normalized = normalize(name);
  return FRC_AWARD_GUIDE.find((award) => award.name.toLowerCase() === normalized.toLowerCase());
}

export function getAwardGuideId(name: string) {
  return getAwardGuide(name)?.id;
}
