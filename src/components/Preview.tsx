"use client"

import ReactMarkdown from "react-markdown"
import Toolbar from "./Toolbar"
import "github-markdown-css/github-markdown.css"

interface Props {
  markdown: string
}

export default function Preview({ markdown }: Props) {

  return (
    <div className="bg-white rounded-xl shadow-sm border flex flex-col">

      <div className="flex justify-between items-center p-4 border-b">

        <h2 className="font-semibold">
          Preview
        </h2>

        <Toolbar markdown={markdown} />

      </div>

      <div className="p-6 overflow-y-auto">

        <article className="markdown-body">
          <ReactMarkdown>
            {markdown}
          </ReactMarkdown>
        </article>

      </div>

    </div>
  )
}