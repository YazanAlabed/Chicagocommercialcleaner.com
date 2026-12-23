"use client"
import { useState } from "react"
export default function Calculator() {
  const [price, setPrice] = useState("")
  const [visits, setVisits] = useState("")
  const a = Number(price), b = Number(visits)
  const total = a * b * 52 / 12
  return <section className="mx-auto my-10 max-w-3xl rounded-2xl bg-slate-100 p-6 text-slate-900">
    <h2 className="text-2xl font-bold">Monthly cleaning cost calculator</h2>
    <p className="my-3">Multiply the per-visit rate by scheduled visits per year and divide by 12. This assumes 52 service weeks and excludes extras.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <label>Quote per visit ($)<input className="block w-full rounded border bg-white p-3" type="number" min="0.01" step="0.01" value={price} onChange={e=>setPrice(e.target.value)} /></label>
      <label>Visits per week<input className="block w-full rounded border bg-white p-3" type="number" min="0.5" step="0.5" value={visits} onChange={e=>setVisits(e.target.value)} /></label>
    </div>
    <output aria-live="polite" className="mt-4 block text-lg font-semibold">{a>0 && b>=0.5 && Number.isFinite(total) ? total.toLocaleString("en-US",{style:"currency",currency:"USD"})+" per month" : "Enter a positive quote and at least 0.5 visits per week."}</output>
  </section>
}
