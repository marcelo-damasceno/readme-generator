export function generateBadges(tech: string): string {

  if (!tech) return ""

  const technologies = tech.split(",")

  return technologies
    .map(t => {
      const name = t.trim()
      return `![${name}](https://img.shields.io/badge/${name}-black)`
    })
    .join(" ")
}