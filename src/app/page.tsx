"use client"

import { useState } from "react"
import Form from "@/components/Form"
import Preview from "@/components/Preview"
import { generateReadme } from "@/lib/generateReadme"
import { ReadmeData } from "@/types/readme"

export default function Home() {

  const [data, setData] = useState<ReadmeData>({
    projectName: "",
    description: "",
    tech: "",
    features: "",
    installation: "",
    usage: "",
    username: "",
    license: "MIT"
  })

  const markdown = generateReadme(data)

  return (
    <div className="min-h-screen bg-gray-50">

      <header className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-6 py-6">

          <h1 className="text-3xl font-bold">
            README Generator
          </h1>

          <p className="text-gray-500 mt-1">
            Gere READMEs profissionais para seus projetos
          </p>

        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid lg:grid-cols-2 gap-8">

        <Form data={data} setData={setData} />

        <Preview markdown={markdown} />

      </main>

    </div>
  )
}