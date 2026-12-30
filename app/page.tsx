import Link from "next/link";
import { Truck, Clock, MapPin, TrendingUp } from "lucide-react";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <header className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
          FleetLink <span className="text-emerald-600">RO</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Companii din logistică și e-commerce găsesc rapid șoferi și curieri disponibili. 
          Mii de posturi vacante, ofertă insuficientă.
        </p>
        <div className="mt-8 flex gap-4 justify-center">
          <Link href="/jobs" className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-emerald-700">
            Vezi joburi / postări
          </Link>
          <a href="#plan" className="border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-100">
            Plan de acțiune
          </a>
        </div>
      </header>

      <section className="grid md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <Truck className="w-8 h-8 text-emerald-600 mb-3" />
          <h3 className="font-semibold text-lg mb-2">Deficit acut</h3>
          <p className="text-slate-600 text-sm">Peste 2.000 posturi de șoferi + 2.800 curieri vacante. Transport și last-mile domină cererea.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <Clock className="w-8 h-8 text-blue-600 mb-3" />
          <h3 className="font-semibold text-lg mb-2">Match rapid</h3>
          <p className="text-slate-600 text-sm">Companii postează ture sau livrări. Șoferi (locali/străini) aplică sau acceptă instant.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <MapPin className="w-8 h-8 text-orange-600 mb-3" />
          <h3 className="font-semibold text-lg mb-2">Hub București + orașe</h3>
          <p className="text-slate-600 text-sm">Focus pe București-Ilfov, Cluj, Timișoara – unde e-commerce și logistică cresc cel mai mult.</p>
        </div>
      </section>

      <section id="plan" className="bg-white rounded-xl p-8 border shadow-sm mb-12">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <TrendingUp className="w-6 h-6" /> Plan de acțiune practic
        </h2>
        <ol className="list-decimal list-inside space-y-3 text-slate-700">
          <li><strong>Validare (săptămâna 1):</strong> Contactează 10 firme de curierat/logistică din București. Întreabă de posturi vacante de șoferi.</li>
          <li><strong>MVP:</strong> Deploy. Adaugă 5-10 joburi reale. Recrutează șoferi de pe grupuri Facebook, WorkinRomania, OLX.</li>
          <li><strong>Monetizare:</strong> Comision 8-12% pe job completat sau abonament lunar pentru companii (299-599 RON) + acces la pool de șoferi.</li>
          <li><strong>Operațional:</strong> Verificare permis, cazier, asigurare. Contracte simple. Focus pe ture flexibile pentru a atrage lucrători străini.</li>
          <li><strong>Scalare:</strong> Extinde pe orașe secundare. Parteneriate cu depozite și platforme e-commerce.</li>
        </ol>
        <p className="mt-4 text-sm text-slate-500">Profit realist: 8-20k EUR/lună după 6 luni cu 30-80 joburi active/lună.</p>
      </section>

      <footer className="text-center text-sm text-slate-500">
        Simplu, util, deploy rapid pe Vercel. Cod curat pentru extindere.
      </footer>
    </main>
  );
}
