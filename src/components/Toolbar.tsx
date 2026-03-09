"use client"

interface Props {
  markdown: string
}

export default function Toolbar({ markdown }: Props) {

  async function copy() {

    await navigator.clipboard.writeText(markdown)

    alert("README copiado!")
  }

  function download() {

    const blob = new Blob([markdown], { type: "text/markdown" })

    const url = URL.createObjectURL(blob)

    const a = document.createElement("a")
    a.href = url
    a.download = "README.md"
    a.click()

    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex gap-2">

      <button
        onClick={copy}
        className="bg-black text-white px-4 py-1.5 rounded-lg hover:opacity-80 transition"
      >
        Copiar
      </button>

      <button
        onClick={download}
        className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition"
      >
        Download
      </button>

    </div>
  )
}