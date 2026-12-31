# Portfólio — Kilvy Emanuel

Aplicação web desenvolvida para apresentar minha trajetória, formação acadêmica, stack de tecnologias e principais projetos de desenvolvimento de software.

🔗 **Acesse online:** [kilvyemanuel.github.io/portfolio](https://kilvyemanuel.github.io/portfolio/)

---

## 🛠️ Tecnologias Utilizadas

* **[React](https://react.dev) & [TypeScript](https://typescriptlang.org):** Construção da interface com tipagem estática.
* **[TanStack Start](https://tanstack.com) & [TanStack Router](https://tanstack.com):** Roteamento type-safe e renderização moderna.
* **[Tailwind CSS](https://tailwindcss.com):** Estilização responsiva e utilitária.
* **[Lucide React](https://lucide.dev):** Biblioteca de ícones.
* **[Vite](https://vitejs.dev):** Bundler e servidor de desenvolvimento.
* **[Vitest](https://vitest.dev):** Testes automatizados de roteamento e componentes.
* **[ESLint](https://eslint.org) & [Prettier](https://prettier.io):** Padronização e qualidade de código.

---

## 📁 Estrutura do Projeto

```text
portfolio/
├── public/                 # Arquivos estáticos (favicon, robots.txt)
├── src/
│   ├── lib/
│   │   └── portfolio.ts    # Dados centralizados (sobre, formação, skills e projetos)
│   ├── routes/
│   │   ├── __root.tsx      # Layout base, metadados e providers
│   │   └── index.tsx       # Página principal do portfólio
│   ├── test/               # Configuração e testes automatizados com Vitest
│   ├── router.tsx          # Instância e configuração do TanStack Router
│   └── styles.css          # Estilos globais e configuração do Tailwind
└── package.json
```

---

## ✏️ Personalização

Todo o conteúdo exibido no site (informações pessoais, links sociais, formação, tecnologias e lista de projetos) está centralizado em **`src/lib/portfolio.ts`**, facilitando atualizações sem necessidade de alterar os componentes visuais.
