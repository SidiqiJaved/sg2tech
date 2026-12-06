import { cn } from '@/lib/cn'

const sources = [
  { name: 'Clover', how: 'Point of sale sales information' },
  { name: 'Uber Eats', how: 'Delivery orders, fees and payouts' },
  { name: 'DoorDash', how: 'Delivery orders, fees and payouts' },
  { name: 'Grubhub', how: 'Delivery orders, fees and payouts' },
] as const

const stages = [
  ['Connect', 'Bring platform information in'],
  ['Structure', 'Map every source to one consistent model'],
  ['Report', 'Statements, trends and location views'],
] as const

const outputs = [
  'Revenue analysis',
  'Monthly statements',
  'Fees and payout visibility',
  'Location comparison',
]

/** Source-to-report data flow. Claims experience with these sources, never a partnership. */
export function IntegrationFlow({ dark = false }: { dark?: boolean }) {
  const box = dark ? 'border-line-dark bg-[#1f2227]' : 'border-line bg-paper'
  return (
    <figure>
      <div className="grid items-stretch gap-4 lg:grid-cols-[1.1fr_auto_1.2fr_auto_1fr] lg:gap-5">
        <ul className="space-y-3">
          {sources.map((s) => (
            <li key={s.name} className={cn('rounded border p-4', box)}>
              <p className="font-display text-lg tracking-tight">{s.name}</p>
              <p className="t-caption mt-0.5">{s.how}</p>
            </li>
          ))}
        </ul>
        <Arrow />
        <ol className={cn('flex flex-col justify-between gap-3 rounded border p-4', box)}>
          <li className="t-label text-copper-deep">SG2 Financial Intelligence</li>
          {stages.map(([t, d], i) => (
            <li key={t} className="flex gap-3 border-t border-current/10 pt-3">
              <span className="t-label mt-0.5 text-copper-deep">{i + 1}</span>
              <span>
                <span className="block font-medium">{t}</span>
                <span className="t-caption block">{d}</span>
              </span>
            </li>
          ))}
        </ol>
        <Arrow />
        <ul className={cn('flex flex-col justify-start gap-2 rounded border p-4', box)}>
          <li className="t-label mb-1 text-copper-deep">What your team gets</li>
          {outputs.map((o) => (
            <li key={o} className="flex items-center gap-2.5 text-[0.95rem]">
              <i aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
              {o}
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="t-caption mt-4 max-w-3xl">
        Connection methods depend on what each platform and account make available. SG2 is not
        affiliated with or endorsed by Uber Eats, DoorDash, Grubhub or Clover.
      </figcaption>
    </figure>
  )
}

function Arrow() {
  return (
    <span aria-hidden className="grid place-items-center text-copper lg:px-0">
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 rotate-90 lg:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M4 12h15m-6-6 6 6-6 6" />
      </svg>
    </span>
  )
}
