"use client";

import { useState } from "react";
import { Plus, Truck, MapPin } from "lucide-react";

type Job = {
  id: number;
  company: string;
  city: string;
  type: string;
  pay: string;
  details: string;
};

const initial: Job[] = [
  { id: 1, company: "LogiHub SRL", city: "București", type: "Șofer van - last mile", pay: "4500 RON/lună + diurne", details: "Program flexibil, mașină oferită, experiență preferabilă" },
  { id: 2, company: "EcomFast", city: "Cluj-Napoca", type: "Curier bicicletă/scuter", pay: "25 RON/oră", details: "Ture de 4-6 ore, zone centrale" },
];

export default function Jobs() {
  const [jobs, setJobs] = useState<Job[]>(initial);
  const [form, setForm] = useState({ company: "", city: "București", type: "Șofer", pay: "", details: "" });

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.company || !form.details) return;
    setJobs([...jobs, { id: Date.now(), ...form }]);
    setForm({ company: "", city: "București", type: "Șofer", pay: "", details: "" });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Joburi & postări</h1>
      <p className="text-slate-600 mb-8">Companii postează nevoi de șoferi/curieri. Șoferii aplică direct.</p>

      <form onSubmit={add} className="bg-white p-6 rounded-xl border mb-8 space-y-4">
        <h2 className="font-semibold flex items-center gap-2"><Plus className="w-5 h-5" /> Postare nouă (companie)</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <input className="border rounded px-3 py-2" placeholder="Nume companie" value={form.company} onChange={e => setForm({...form, company: e.target.value})} />
          <select className="border rounded px-3 py-2" value={form.city} onChange={e => setForm({...form, city: e.target.value})}>
            <option>București</option>
            <option>Cluj-Napoca</option>
            <option>Timișoara</option>
            <option>Iași</option>
            <option>Brașov</option>
          </select>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <select className="border rounded px-3 py-2" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
            <option>Șofer</option>
            <option>Curier</option>
            <option>Șofer van</option>
            <option>Șofer TIR</option>
          </select>
          <input className="border rounded px-3 py-2" placeholder="Plată (RON)" value={form.pay} onChange={e => setForm({...form, pay: e.target.value})} />
        </div>
        <textarea className="border rounded px-3 py-2 w-full" rows={3} placeholder="Detalii: program, mașină, cerințe" value={form.details} onChange={e => setForm({...form, details: e.target.value})} />
        <button type="submit" className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700">Publică jobul</button>
      </form>

      <div className="space-y-4">
        {jobs.map(j => (
          <div key={j.id} className="bg-white p-5 rounded-xl border">
            <div className="flex items-center gap-2 mb-1">
              <Truck className="w-4 h-4 text-emerald-600" />
              <span className="font-medium">{j.company}</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">{j.type}</span>
            </div>
            <p className="text-sm text-slate-700">{j.details}</p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> {j.city} · {j.pay}</p>
            <button className="mt-2 text-sm text-emerald-600 hover:underline">Aplică / Contactează</button>
          </div>
        ))}
      </div>
    </div>
  );
}
