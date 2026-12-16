	export const modulos = [
  { id: 1, nome: "Lógica de Programação e Algoritmos", horas: 32, resumo: "Algoritmos, variáveis, decisões e repetições." },
  { id: 2, nome: "Arquitetura da Informação", horas: 32, resumo: "Organização da informação, navegação, usabilidade e acessibilidade." },
  { id: 3, nome: "Fundamentos de Desenvolvimento Web", horas: 32, resumo: "HTML, CSS, JavaScript e páginas responsivas." },
  { id: 4, nome: "Desenvolvimento Front-end com React", horas: 40, resumo: "Componentes, estado, eventos, rotas e APIs." },
  { id: 5, nome: "Desenvolvimento Back-end com Node.js e Express", horas: 40, resumo: "Servidores, APIs REST, middlewares e CRUD." },
  { id: 6, nome: "Desenvolvimento Mobile com React Native", horas: 32, resumo: "Interfaces mobile, navegação, armazenamento e publicação." },
  { id: 7, nome: "Programação em Python", horas: 40, resumo: "Estruturas de dados, funções, módulos e orientação a objetos." },
  { id: 8, nome: "Linguagem de Programação C++", horas: 40, resumo: "Funções, ponteiros, classes e biblioteca padrão." },
  { id: 9, nome: "Bancos de Dados e SQL", horas: 32, resumo: "Modelagem relacional, consultas, junções e transações." },
  { id: 10, nome: "Testes e Qualidade de Software", horas: 20, resumo: "Testes de unidade, integração, sistema e automação." },
  { id: 11, nome: "DevOps e Cloud Computing", horas: 32, resumo: "Git, containers, CI/CD, infraestrutura como código e observabilidade." }
];

export function totalHoras(lista = modulos) {
  return lista.reduce((total, modulo) => total + modulo.horas, 0);
}

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function filtrarModulos(busca) {
  const termo = normalizar(busca.trim());
  return modulos.filter(modulo => normalizar(modulo.nome).includes(termo));
}
