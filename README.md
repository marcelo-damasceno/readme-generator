<!--
README do projeto `readme-generator`.
Este conteúdo substitui o template padrão gerado pelo
`create-next-app` e explica o propósito, uso e como contribuir.
-->

# 📄 Readme Generator

> Aplicação web para criar rapidamente um arquivo `README.md`
> preenchendo apenas campos básicos em um formulário. O markdown
> gerado vem com badges, índice e é exibido em tempo real antes de
> copiar/baixar.

## ✨ Visão geral

`readme-generator` é um projeto open‑source desenvolvido em Next.js
e TypeScript. Ele demonstra como construir uma interface simples que
gera documentação a partir de entradas do usuário e oferece
funcionalidades úteis como cópia para clipboard e download do arquivo.

### Principais recursos

- Formulário com campos de entrada para nome do projeto, descrição,
  tecnologias, instalação, uso, funcionalidades, licença e usuário GitHub.
- Renderização do markdown em tempo real com `react-markdown` e
  estilos oficiais do GitHub (`github-markdown-css`).
- Geração automática de badges de tecnologia através de `generateBadges`.
- Botões para **copiar** o texto gerado ou **baixar** o `README.md`.

---

## 🚀 Tecnologias usadas

| Camada | Ferramentas |
|--------|------------|
| Framework | Next.js 16 (App Router) + React 19 |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS |
| Markdown | react-markdown, github-markdown-css |

---

## 💻 Como rodar localmente

1. Clone o repositório:

	```bash
	git clone https://github.com/marcelo-damasceno/readme-generator.git
	cd readme-generator
	```

2. Instale as dependências:

	```bash
	npm install
	```

3. Inicie o servidor de desenvolvimento:

	```bash
	npm run dev
	```

4. Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## ⚙️ Scripts disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o app em modo de desenvolvimento |
| `npm run build` | Gera os arquivos de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa o ESLint para análise estática |

---

## 📄 Licença

Distribuído sob a licença [MIT](LICENSE).

---

## 🙋‍♂️ Autor

Marcelo – [@marcelo-damasceno](https://github.com/marcelo-damasceno)

Contribuições, sugestões e correções são bem-vindas! Abra uma issue
ou envie um pull request.
