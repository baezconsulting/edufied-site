import { balanced } from '../site.js'

function RosterTable({ data, columns, highlight }) {
  return (
    <div className={`rounded-3xl p-6 sm:p-7 ${highlight ? 'bg-white shadow-lg ring-2 ring-yellow' : 'bg-white/60'}`}>
      <p className="font-semibold">{data.label}</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[15px]">
          <thead>
            <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
              <th scope="col" className="py-2 pr-3 font-semibold">Class</th>
              {columns.map((c) => (
                <th key={c} scope="col" className="px-2 py-2 text-right font-semibold">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r) => (
              <tr key={r.name} className="border-b border-line last:border-0">
                <th scope="row" className="py-3 pr-3 font-semibold">
                  {r.name}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} className="px-2 py-3 text-right font-serif text-lg tabular-nums">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function BalancedPage() {
  const ex = balanced.example
  return (
    <>
      <section className="bg-[#fff6d9] px-6 pt-14 pb-20 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <a href="/#products" className="text-sm font-semibold text-[#7a5a00] hover:underline">
            ← All products
          </a>
          <p className="mt-8 text-sm font-bold tracking-[0.14em] text-[#7a5a00] uppercase">{balanced.label}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl">
            {balanced.title}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#5c5030]">{balanced.body}</p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-indigo px-7 py-4 font-semibold text-white transition-colors hover:bg-indigo-dark"
          >
            Request a demo
          </a>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <h2 className="font-serif text-4xl font-medium tracking-tight">{balanced.whatTitle}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{balanced.what}</p>
          </div>

          <h3 className="mt-14 font-serif text-2xl font-medium">{ex.title}</h3>
          <div className="mt-6 grid gap-6 rounded-[2rem] bg-sand p-4 sm:p-6 lg:grid-cols-2">
            <RosterTable data={ex.before} columns={ex.columns} />
            <RosterTable data={ex.after} columns={ex.columns} highlight />
          </div>
          <p className="mt-3 text-sm text-muted">{ex.note}</p>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 rounded-[2rem] bg-[#eaf5fb] p-8 sm:p-10">
          <img src="/edis-mark.svg" alt="" className="h-16 w-auto" />
          <div className="min-w-0 flex-[1_1_480px]">
            <h2 className="font-serif text-3xl font-medium">{balanced.poweredTitle}</h2>
            <p className="mt-3 text-lg leading-relaxed text-[#4a5560]">{balanced.powered}</p>
          </div>
          <a href="/edis/" className="font-semibold text-blue-dark hover:underline">
            About EDIS →
          </a>
        </div>
      </section>
    </>
  )
}
