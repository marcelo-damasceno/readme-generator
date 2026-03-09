"use client"

import { ReadmeData } from "@/types/readme"
import { licenses } from "@/constants/licenses"

interface Props {
  data: ReadmeData
  setData: React.Dispatch<React.SetStateAction<ReadmeData>>
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
}

export default function Form({ data, setData }: Props) {

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {

    const { name, value } = e.target

    setData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">

      <h2 className="text-xl font-semibold mb-6">
        Informações do Projeto
      </h2>

      <div className="space-y-4">

        <Input
          label="Nome do projeto"
          name="projectName"
          value={data.projectName}
          onChange={handleChange}
        />

        <Textarea
          label="Descrição"
          name="description"
          value={data.description}
          onChange={handleChange}
        />

        <Input
          label="Tecnologias"
          name="tech"
          value={data.tech}
          placeholder="React, Next.js, Node"
          onChange={handleChange}
        />

        <Textarea
          label="Instalação"
          name="installation"
          value={data.installation}
          onChange={handleChange}
        />

        <Textarea
          label="Uso"
          name="usage"
          value={data.usage}
          onChange={handleChange}
        />

        <Textarea
          label="Funcionalidades"
          name="features"
          value={data.features}
          onChange={handleChange}
        />

        <Input
          label="Usuário GitHub"
          name="username"
          value={data.username}
          onChange={handleChange}
        />

        <div>
          <label className="text-sm font-medium text-gray-600">
            Licença
          </label>

          <select
            name="license"
            value={data.license}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-black"
          >
            {licenses.map(l => (
              <option key={l}>{l}</option>
            ))}
          </select>
        </div>

      </div>

    </div>
  )
}

function Input({ label, ...props }: InputProps) {

  return (
    <div>
      <label className="text-sm font-medium text-gray-600">
        {label}
      </label>

      <input
        {...props}
        className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-black"
      />
    </div>
  )
}

function Textarea({ label, ...props }: TextareaProps) {

  return (
    <div>
      <label className="text-sm font-medium text-gray-600">
        {label}
      </label>

      <textarea
        {...props}
        rows={3}
        className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-black"
      />
    </div>
  )
}