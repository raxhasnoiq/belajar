"use client"
import { useState } from "react"

export default function Page() {
  const [text, setText] = useState("")

  function tampilData(event) {
    setText(event.target.value)
  }

  return (
    <div className="p-6">
      <input
        onChange={tampilData}
        type="text"
        className="border px-2 py-1"
        placeholder="tulis apa aja"
      />

      {/* tampilkan teks sebagai paragraf */}
      {text && <p className="mt-4">{text}</p>}
    </div>
  )
}
