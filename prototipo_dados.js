/* Dados FICTÍCIOS do protótipo. Em produção isto vem do banco (Jinja/endpoint), não de um arquivo JS.
   Modelo: Equipe -> membros, unidade de produção (opcional), atributos (opcionais, com opções e fator). */
window.EQUIPES = {
  solda: {
    nome: "Solda", custoHora: 52.00,
    unidade: { sigla: "kg", rotulo: "Arame/eletrodo consumido" },
    atributos: [{ chave: "posicao", rotulo: "Posição", obrigatorio: false,
      opcoes: [["Plana", 1.0], ["Horizontal", 1.2], ["Vertical", 1.5], ["Sobrecabeça", 2.0], ["Tubulação", 2.0]] }],
    membros: ["Adriano Exemplo", "Bruno Exemplo", "Cícero Exemplo", "Diego Exemplo", "Rafael Exemplo"], presencaDiaria: true
  },
  eletrica:   { nome: "Elétrica", custoHora: 50.00, unidade: null, atributos: [], membros: ["Lucas Exemplo", "Marcos Exemplo"] },
  hidraulica: { nome: "Hidráulica", custoHora: 50.00, unidade: null, atributos: [], membros: ["Otávio Exemplo", "Paulo Exemplo"] },
  guindaste:  { nome: "Guindaste", custoHora: 280.00, unidade: null, atributos: [], membros: ["Sérgio Exemplo (operador)"] },
  mecanica:   { nome: "Mecânica", custoHora: 48.00, unidade: null, atributos: [], presencaDiaria: true, membros: ["Pedro Exemplo", "Rafael Exemplo"] },
  pintura:    { nome: "Pintura", custoHora: 38.00, unidade: { sigla: "m²", rotulo: "Área pintada" }, atributos: [], presencaDiaria: true, membros: ["Tiago Exemplo", "Vítor Exemplo", "Wagner Exemplo"] },
  fibra:      { nome: "Carpintaria/Fibra", custoHora: 45.00, unidade: null, atributos: [], membros: ["Xavier Exemplo"] },
  outros:     { nome: "Outros", custoHora: 35.00, unidade: null, atributos: [], membros: ["Zeca Exemplo"] }
};
/* OS em andamento e seus serviços (a categoria do serviço = equipe). */
window.OS_ABERTAS = {
  "0145": { titulo: "0145 · Construção do B/P Mar Azul II", tipo: "Construção", servicos: [
    ["Montagem do casco", "solda"], ["Instalação elétrica geral", "eletrica"], ["Rede hidráulica e bombas", "hidraulica"], ["Laminação da casaria", "fibra"], ["Pintura do casco", "pintura"] ] },
  "0142": { titulo: "0142 · B/P Mar Azul", tipo: "Reparo", servicos: [
    ["Troca de eixo propulsor", "mecanica"], ["Raspagem e pintura de casco", "pintura"], ["Troca de 4 chapas no costado", "solda"], ["Docagem / subida na carreira", "guindaste"], ["Fixação de painel solar", "eletrica"] ] },
  "0150": { titulo: "0150 · B/P Atlântico", tipo: "Reparo", servicos: [["Troca de bomba de porão", "hidraulica"], ["Pintura de casco", "pintura"]] },
  "0152": { titulo: "0152 · B/P Dourado", tipo: "Reparo", servicos: [["Revisão do quadro elétrico", "eletrica"], ["Reforço da quilha", "solda"]] }
};
/* Semana 19/10 a 24/10/2026 (seg-sáb). [pessoa, equipe, dia(0-5), os, serviço, horas, qtd, atributo, quem apontou] */
window.DIAS_SEMANA = ["Seg 19/10", "Ter 20/10", "Qua 21/10", "Qui 22/10", "Sex 23/10", "Sáb 24/10"];
window.APONTAMENTOS = (function () {
  const L = [];
  const A = (p, e, d, os, s, h, q, at, quem) => L.push({ p, e, d, os, s, h, q, at, quem: quem || "Yan (Apontador)" });
  for (let d = 0; d < 5; d++) A("Adriano Exemplo", "solda", d, "0145", "Montagem do casco", 8, d < 4 ? 2 : 1, "Plana");
  [["Vertical", 1], ["Sobrecabeça", 0.5], ["Vertical", 1], ["Sobrecabeça", 1], ["Vertical", 0.5]].forEach(([at, q], d) => A("Bruno Exemplo", "solda", d, "0145", "Montagem do casco", 8, q, at, d === 2 ? "Rui (Enc)" : null));
  [0, 2, 4].forEach((d, i) => A("Cícero Exemplo", "solda", d, "0142", "Troca de 4 chapas no costado", d === 4 ? 4 : 8, [3, 3, 2][i], "Plana"));
  [[0, 9], [1, 11], [2, 8], [3, 8], [4, 8]].forEach(([d, h]) => A("Diego Exemplo", "solda", d, "0145", "Montagem do casco", h, d === 1 ? 0.5 : 0.4, "Horizontal"));
  A("Lucas Exemplo", "eletrica", 1, "0145", "Instalação elétrica geral", 8, null, null);
  A("Lucas Exemplo", "eletrica", 4, "0142", "Fixação de painel solar", 5.5, null, null);
  A("Pedro Exemplo", "mecanica", 4, "0142", "Troca de eixo propulsor", 10, null, null);
  [0, 1, 2, 3].forEach((d) => A("Pedro Exemplo", "mecanica", d, "0142", "Troca de eixo propulsor", 8, null, null));
  [0, 1, 2, 4].forEach((d) => A("Rafael Exemplo", "mecanica", d, "0142", "Troca de eixo propulsor", 8, null, null));
  A("Marcos Exemplo", "eletrica", 1, "0145", "Instalação elétrica geral", 8, null, null);
  A("Marcos Exemplo", "eletrica", 2, "0145", "Instalação elétrica geral", 12, null, null, "Rui (Enc)");
  A("Marcos Exemplo", "eletrica", 4, "0152", "Revisão do quadro elétrico", 6, null, null);
  return L;
})();

/* Já lançados HOJE (26/10/2026) — base de conferência: quem apontou e quando. */
window.HOJE = "2026-10-26";
window.LANCADOS_HOJE = [
  { p: "Rafael Exemplo", e: "mecanica", os: "0142", s: "Troca de eixo propulsor", h: 4, q: null, at: null, quem: "Yan (Apontador)", quando: "26/10/2026 08:10" },
  { p: "Tiago Exemplo", e: "pintura", os: "0142", s: "Raspagem e pintura de casco", h: 3, q: 40, at: null, quem: "Yan (Apontador)", quando: "26/10/2026 08:12", editado: "Ana (Adm) em 26/10 09:02" }
];

/* ---------- Clientes, barcos, OS por barco e documentos (mesmos dados das outras telas) ---------- */
window.CLIENTES = [
  { id: "pesca", nome: "Pesca Exemplo Ltda", pessoa: "PJ", doc: "11.222.333/0001-44", cidade: "Itajaí/SC", fone: "(47) 99999-0101" },
  { id: "armador", nome: "Armador Exemplo", pessoa: "PJ", doc: "22.333.444/0001-55", cidade: "Navegantes/SC", fone: "(47) 99999-0202" },
  { id: "jose", nome: "José Exemplo", pessoa: "PF", doc: "***.456.789-**", cidade: "Navegantes/SC", fone: "(47) 99999-0303" },
  { id: "maria", nome: "Maria Exemplo", pessoa: "PF", doc: "***.321.654-**", cidade: "Itajaí/SC", fone: "(47) 99999-0404" },
  { id: "joao", nome: "João Exemplo", pessoa: "PF", doc: "***.987.123-**", cidade: "Penha/SC", fone: "(47) 99999-0505" }
];
/* Critério de EXEMPLO (a confirmar com o documento da Marinha): porte pela AB e faixa pelo comprimento. */
window.PORTE = (ab) => ab < 20 ? "Pequeno" : ab <= 100 ? "Médio" : "Grande";
window.FAIXA = (m) => m <= 12 ? "até 12 m" : m <= 24 ? "12 a 24 m" : "acima de 24 m";
window.BARCOS = [
  { id: "mar-azul", nome: "B/P Mar Azul", cliente: "pesca", inscricao: "4430012345", comp: 18.5, ab: 62, casco: "Aço", ano: 2009, porto: "Itajaí/SC" },
  { id: "mar-azul-ii", nome: "B/P Mar Azul II", cliente: "armador", inscricao: "em emissão", comp: 22.0, ab: 98, casco: "Aço", ano: 2027, porto: "Navegantes/SC", obs: "Em construção (OS 0145)" },
  { id: "dourado", nome: "B/P Dourado", cliente: "pesca", inscricao: "4430023456", comp: 16.0, ab: 45, casco: "Madeira", ano: 1998, porto: "Itajaí/SC" },
  { id: "netuno-ii", nome: "B/P Netuno II", cliente: "joao", inscricao: "4430034567", comp: 24.5, ab: 140, casco: "Aço", ano: 2012, porto: "Itajaí/SC" },
  { id: "atlantico", nome: "B/P Atlântico", cliente: "armador", inscricao: "4430045678", comp: 21.0, ab: 85, casco: "Aço", ano: 2005, porto: "Navegantes/SC" },
  { id: "corvina", nome: "B/P Corvina", cliente: "jose", inscricao: "4430056789", comp: 12.8, ab: 18, casco: "Madeira", ano: 1990, porto: "Navegantes/SC" },
  { id: "estrela-sul", nome: "B/P Estrela do Sul", cliente: "maria", inscricao: "4430067890", comp: 15.2, ab: 38, casco: "Fibra", ano: 2015, porto: "Itajaí/SC" },
  { id: "estrela-guia", nome: "B/P Estrela Guia", cliente: "armador", inscricao: "em emissão", comp: 23.0, ab: 105, casco: "Aço", ano: 2027, porto: "Navegantes/SC", obs: "Construção aprovada (OS 0154)" }
];
window.OS_DO_BARCO = {
  "mar-azul": [
    { n: "0142", tipo: "Reparo", estado: "Em execução", entrada: "02/10/2026", resumo: "Infiltração no casco e troca do eixo", custo: "R$ 14.289,00" },
    { n: "0118", tipo: "Reparo", estado: "Fechada", entrada: "10/03/2026", resumo: "Pintura de casco e revisão do leme", custo: "R$ 9.870,00" },
    { n: "0097", tipo: "Reparo", estado: "Fechada", entrada: "22/07/2025", resumo: "Troca de hélice", custo: "R$ 6.420,00" }
  ],
  "mar-azul-ii": [{ n: "0145", tipo: "Construção", estado: "Em execução", entrada: "10/03/2026", resumo: "Construção do B/P Mar Azul II", custo: "R$ 612.480,00" }]
};
/* DOCUMENTOS (barco obrigatório; OS e serviço opcionais). origem: upload | apontamento. */
window.DOCUMENTOS = [
  { id: 1, barco: "mar-azul", tipo: "Foto", os: "0142", servico: "Fixação de painel solar", data: "2026-10-23", origem: "apontamento", autor: "Yan (Apontador)", nome: "Painel solar fixado no teto da casaria", cor: "#d1fae5" },
  { id: 2, barco: "mar-azul", tipo: "Foto", os: "0142", servico: "Troca de eixo propulsor", data: "2026-10-23", origem: "apontamento", autor: "Yan (Apontador)", nome: "Eixo novo posicionado", cor: "#ffedd5" },
  { id: 3, barco: "mar-azul", tipo: "Nota fiscal", os: "0142", servico: "Troca de eixo propulsor", data: "2026-10-08", origem: "upload", autor: "Ana (Adm)", nome: "NF-e 1290 · Metalúrgica Exemplo · R$ 7.800,00", cor: "#e0e7ff" },
  { id: 4, barco: "mar-azul", tipo: "Nota fiscal", os: "0142", servico: "Fixação de painel solar", data: "2026-10-16", origem: "upload", autor: "Ana (Adm)", nome: "NF-e 552 · Casa de Materiais Exemplo · R$ 200,00", cor: "#e0e7ff" },
  { id: 5, barco: "mar-azul", tipo: "Foto", os: "0142", servico: "Raspagem e pintura de casco", data: "2026-10-14", origem: "upload", autor: "Carlos (Dono)", nome: "Casco raspado, antes da pintura", cor: "#e0f2fe" },
  { id: 6, barco: "mar-azul", tipo: "Orçamento", os: "0142", servico: null, data: "2026-10-04", origem: "upload", autor: "Ana (Adm)", nome: "Orçamento versão 2 (aceito)", cor: "#fef3c7" },
  { id: 7, barco: "mar-azul", tipo: "Documento do barco/TIE", os: null, servico: null, data: "2026-10-02", origem: "upload", autor: "Ana (Adm)", nome: "TIE do B/P Mar Azul (frente e verso)", cor: "#f1f5f9" },
  { id: 8, barco: "mar-azul", tipo: "Foto", os: "0142", servico: "Docagem / subida na carreira", data: "2026-10-05", origem: "apontamento", autor: "Yan (Apontador)", nome: "Barco subindo na carreira", cor: "#fef9c3" },
  { id: 9, barco: "mar-azul", tipo: "Foto", os: "0118", servico: "Pintura de casco", data: "2026-03-18", origem: "upload", autor: "Carlos (Dono)", nome: "Pintura de casco concluída (OS 0118)", cor: "#e0f2fe" },
  { id: 10, barco: "mar-azul-ii", tipo: "Foto", os: "0145", servico: "Montagem do casco", data: "2026-10-23", origem: "apontamento", autor: "Yan (Apontador)", nome: "Cavernas soldadas, popa", cor: "#fee2e2" },
  { id: 11, barco: "mar-azul-ii", tipo: "Orçamento", os: "0145", servico: null, data: "2026-02-20", origem: "upload", autor: "Ana (Adm)", nome: "Contrato de construção assinado", cor: "#fef3c7" },
  { id: 12, barco: "netuno-ii", tipo: "Nota fiscal", os: "0141", servico: "Revisão do motor principal", data: "2026-10-01", origem: "upload", autor: "Ana (Adm)", nome: "NF-e 7731 · Tintas Náuticas Exemplo", cor: "#e0e7ff" }
];
window.ICONE_TIPO = { "Foto": "📷", "Nota fiscal": "🧾", "Documento do barco/TIE": "🪪", "Orçamento": "📄", "Outro": "📎" };
window.FUNCIONARIOS = [
  ["Adriano Exemplo", "Soldador"], ["Bruno Exemplo", "Soldador"], ["Cícero Exemplo", "Soldador"], ["Diego Exemplo", "Soldador"],
  ["Rafael Exemplo", "Mecânico / soldador"], ["Pedro Exemplo", "Mecânico"], ["Lucas Exemplo", "Eletricista"], ["Marcos Exemplo", "Eletricista"],
  ["Otávio Exemplo", "Encanador naval"], ["Paulo Exemplo", "Encanador naval"], ["Sérgio Exemplo (operador)", "Operador de guindaste"],
  ["Tiago Exemplo", "Pintor"], ["Vítor Exemplo", "Pintor"], ["Wagner Exemplo", "Pintor"], ["Xavier Exemplo", "Carpinteiro/fibra"], ["Zeca Exemplo", "Ajudante geral"]
];
