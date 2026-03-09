import { ReadmeData } from "@/types/readme"
import { generateBadges } from "./generateBadges"

export function generateReadme(data: ReadmeData): string {

const badges = generateBadges(data.tech)

return `# ${data.projectName}

${badges}

## 📖 Descrição

${data.description}

---

## 📚 Índice

- [Tecnologias](#-tecnologias)
- [Instalação](#-instalação)
- [Uso](#-uso)
- [Funcionalidades](#-funcionalidades)
- [Licença](#-licença)

---

## 🚀 Tecnologias

${data.tech}

---

## 📦 Instalação

\`\`\`bash
${data.installation}
\`\`\`

---

## ▶️ Uso

\`\`\`bash
${data.usage}
\`\`\`

---

## ✨ Funcionalidades

${data.features}

---

## 📄 Licença

${data.license}

---

## 👨‍💻 Autor

${data.username}

`
}