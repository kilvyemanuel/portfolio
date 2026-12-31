export const portfolio = {
  name: "Kilvy Emanuel",
  username: "kilvyemanuel",
  education: "Ciência da Computação",
  university: "Universidade Federal de Sergipe",
  introduction:
    "Sou estudante de Ciência da Computação na Universidade Federal de Sergipe. Comecei a programar por amor à tecnologia e pela minha paixão por jogos. Gosto de transformar ideias em software e aprender algo novo a cada projeto.",
  interests: ["Tecnologia", "Jogos", "Filmes de super-heróis"],
  quote: "Com grandes poderes vêm grandes responsabilidades.",
  technologies: [
    { category: "Linguagens", items: ["Java", "JavaScript", "Python"] },
    { category: "Frontend", items: ["React"] },
    { category: "Backend", items: ["Spring Boot"] },
    { category: "Dados e infraestrutura", items: ["PostgreSQL", "Docker"] },
    { category: "Ferramentas", items: ["Git"] },
  ],
} as const;

export const projects = [
  {
    slug: "portfolio",
    title: "Portfólio Pessoal",
    description:
      "Aplicação web responsiva desenvolvida para apresentar minha trajetória, formação acadêmica, stack de tecnologias e principais projetos.",
    technologies: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"],
  },
  {
    slug: "api-biblioteca",
    title: "API Biblioteca",
    description:
      "API REST para gerenciamento de biblioteca, com catálogo, exemplares, empréstimos, renovações, reservas, três papéis de acesso e relatórios.",
    technologies: ["Java 21", "Spring Boot 4", "PostgreSQL", "JWT"],
  },
  {
    slug: "crud-engdados-mongodb",
    title: "CRUD · Engenharia de Dados",
    description: "CRUD com Flask e MongoDB, desenvolvido para a disciplina de Engenharia de Dados.",
    technologies: ["Flask", "MongoDB", "HTML5", "CSS3"],
  },
  {
    slug: "crud-medicamentos",
    title: "CRUD Medicamentos",
    description:
      "Aplicação web leve para cadastro e gerenciamento de medicamentos, desenvolvida com HTML5, CSS3 e JavaScript puro.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    slug: "allstocker",
    title: "AllStocker",
    description:
      "Sistema web de controle de estoque com compras, orçamentos, vendas, caixa, contas a pagar e a receber e acesso por perfil.",
    technologies: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
  },
  {
    slug: "condominio",
    title: "Sistema de Gestão de Condomínio",
    description:
      "MVP de um sistema de gestão de condomínio, desenvolvido para a disciplina de Engenharia de Software.",
    technologies: ["Java", "Spring Boot", "React", "TypeScript", "PostgreSQL"],
  },
] as const;
