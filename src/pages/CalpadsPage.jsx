import { calpads } from '../site.js'

// Stylized preview of the dashboard. Illustrative numbers only, no real district data.
function DashboardPreview() {
  const kpis = [
    { label: 'Total errors', value: '1,240', note: 'Failed rule executions' },
    { label: 'Total warnings', value: '3', note: 'Rules that could not run' },
    { label: '% change', value: '−12.4%', note: 'vs. prior day with runs' },
    { label: 'Avg. time to resolution', value: '6.2 days', note: 'Failed → succeeded' },
  ]
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-3xl border border-[#e4e2f0] bg-white shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eeedf5] px-6 py-4">
        <div>
          <p className="font-semibold">Data Quality Dashboard</p>
          <p className="text-sm text-muted">Executive overview of rule execution health</p>
        </div>
        <div className="flex gap-2 text-xs font-semibold text-muted">
          <span className="rounded-lg border border-[#e4e2f0] px-2.5 py-1">CSV</span>
          <span className="rounded-lg border border-[#e4e2f0] px-2.5 py-1">PDF</span>
        </div>
      </div>
      <div className="p-6">
        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[#e4e2f0] p-1 text-sm font-semibold text-muted">
          <span className="rounded-lg bg-[#8f7cf0] px-3 py-1.5 text-white">Overview</span>
          <span className="px-3 py-1.5">Trend analysis</span>
          <span className="px-3 py-1.5">Deep dive</span>
          <span className="px-3 py-1.5">Time to resolution</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-2xl border border-[#eeedf5] p-4">
              <p className="text-[11px] font-semibold tracking-wide text-muted uppercase">{k.label}</p>
              <p className="mt-1 text-2xl font-bold">{k.value}</p>
              <p className="mt-1 text-xs text-muted">{k.note}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl border border-[#eeedf5] p-4">
          <p className="text-sm font-semibold">Error trend over time</p>
          <svg viewBox="0 0 600 140" className="mt-3 h-32 w-full" preserveAspectRatio="none">
            {[20, 55, 90, 125].map((y) => (
              <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#f0eff5" />
            ))}
            <path d="M0 30 L100 38 L200 34 L300 60 L400 72 L500 95 L600 104 L600 125 L0 125 Z" fill="#b23a3a" opacity="0.08" />
            <path d="M0 30 L100 38 L200 34 L300 60 L400 72 L500 95 L600 104" fill="none" stroke="#b23a3a" strokeWidth="3" />
            <path d="M0 122 L100 121 L200 123 L300 122 L400 123 L500 122 L600 123" fill="none" stroke="#d17a26" strokeWidth="3" />
          </svg>
          <div className="mt-2 flex gap-4 text-xs text-muted">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#b23a3a]" />Errors</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#d17a26]" />Warnings</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CalpadsPage() {
  const ex = calpads.example
  return (
    <>
      <section className="bg-[#fdeeea] px-6 pt-14 pb-20 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <a href="/#products" className="text-sm font-semibold text-coral-dark hover:underline">
            ← All products
          </a>
          <p className="mt-8 text-sm font-bold tracking-[0.14em] text-coral-dark uppercase">{calpads.label}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.05] font-medium tracking-tight sm:text-6xl">
            {calpads.title}
          </h1>
          <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#5d4a45]">{calpads.body}</p>
          <a
            href="#contact"
            className="mt-8 inline-block rounded-full bg-coral-dark px-7 py-4 font-semibold text-white transition-colors hover:bg-[#8a2818]"
          >
            Request a demo
          </a>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-serif text-4xl font-medium tracking-tight">{calpads.exampleTitle}</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-line">
              <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Student exit record</p>
              <dl className="mt-4">
                {ex.record.map(([k, v]) => {
                  const bad = k === 'Age on Exit Date'
                  return (
                    <div key={k} className="flex justify-between gap-4 border-b border-line py-3 last:border-0">
                      <dt className="text-muted">{k}</dt>
                      <dd className={`font-semibold tabular-nums ${bad ? 'rounded-md bg-[#fdeeea] px-2 text-coral-dark' : ''}`}>{v}</dd>
                    </div>
                  )
                })}
              </dl>
              <div className="mt-5 rounded-2xl bg-[#fdeeea] p-4">
                <p className="text-sm font-bold text-coral-dark">Rule {ex.rule}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#5d4a45]">{ex.ruleText}</p>
              </div>
              <p className="mt-4 text-xs text-muted">{calpads.exampleNote}</p>
            </div>

            <ol className="space-y-5">
              {ex.steps.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-coral font-serif text-lg text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium">{s.title}</h3>
                    <p className="mt-1.5 text-lg leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16 rounded-3xl bg-sand p-8">
            <h2 className="font-serif text-3xl font-medium">{calpads.fieldsTitle}</h2>
            <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {calpads.fields.map((f) => (
                <li key={f} className="border-b border-[#ddd5c6] py-3 text-[17px] font-medium">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f5fb] px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="font-serif text-4xl font-medium tracking-tight">{calpads.previewTitle}</h2>
            <ul className="mt-6 space-y-4">
              {calpads.features.map((f) => (
                <li key={f.title}>
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-muted">{f.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <DashboardPreview />
            <p className="mt-3 text-sm text-muted">{calpads.previewNote}</p>
          </div>
        </div>
      </section>
    </>
  )
}
