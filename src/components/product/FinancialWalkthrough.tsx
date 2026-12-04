import { useState } from 'react'
import {
  byLocation,
  cell,
  channels,
  locations,
  netOf,
  reconciliation,
  sumAmounts,
  total,
  type LocationId,
} from '@/content/fiDemoData'

const usd = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

/** Synthetic payout differences are assigned to locations only for this walkthrough.
 * The assignments preserve the existing all-location reconciliation totals. */
export function FinancialWalkthrough() {
  const [location, setLocation] = useState<LocationId | 'all'>('all')
  const [open, setOpen] = useState<string | null>(null)
  const amounts = location === 'all' ? total : byLocation[location]
  const rows = channels
    .filter((c) => c.payoutSource)
    .map((channel) => {
      const scope = location === 'all' ? locations : locations.filter((l) => l.id === location)
      const expected = netOf(sumAmounts(scope.map((l) => cell(l.id, channel.id))))
      const aggregate = reconciliation.find((row) => row.id === channel.id)!
      const differenceApplies =
        location === 'all' ||
        (channel.id === 'platformB' && location === 'L02') ||
        (channel.id === 'direct' && location === 'L04')
      const difference = differenceApplies ? aggregate.difference : 0
      return {
        id: channel.id,
        label: channel.label,
        expected,
        reported: expected + difference,
        difference,
        status:
          difference === 0
            ? 'Matched'
            : channel.id === 'direct'
              ? 'Timing difference'
              : 'Needs review',
        note:
          difference === 0
            ? 'Expected and reported amounts match in this example.'
            : aggregate.note,
      }
    })
  const scopeName =
    location === 'all' ? 'All locations' : locations.find((l) => l.id === location)!.name
  return (
    <div className="space-y-6 text-ink">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl">Follow a payout difference</h3>
          <p className="t-caption mt-1">Week 12, Monday to Sunday. All data is made up.</p>
        </div>
        <label className="text-sm font-medium">
          Sample location
          <select
            value={location}
            onChange={(e) => {
              setLocation(e.target.value as LocationId | 'all')
              setOpen(null)
            }}
            className="mt-2 block w-full rounded border border-ink/40 bg-paper px-4 py-3"
          >
            <option value="all">All locations</option>
            {locations.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="t-caption">
        Try Location 02 and open Delivery platform B to investigate an unexplained shortfall.
        Location 04 has a separate timing example.
      </p>
      <div aria-live="polite" aria-atomic="true" className="grid gap-3 sm:grid-cols-3">
        {[
          ['Gross sales', amounts.gross],
          ['Deductions', amounts.discounts + amounts.refunds + amounts.fees],
          ['Calculated after deductions', netOf(amounts)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-line bg-ivory p-4">
            <p className="text-sm text-ink-soft">{label}</p>
            <p className="mt-2 font-display text-2xl tabular-nums">{usd(Number(value))}</p>
          </div>
        ))}
        <p className="sr-only">Showing {scopeName}</p>
      </div>
      <p className="t-caption">
        The cards include POS sales. The payout comparison below includes delivery platforms and
        direct online orders only. Calculated amounts exclude operating costs and are not profit or
        verified bank deposits.
      </p>
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.id} className="rounded-lg border border-line">
            <button
              type="button"
              aria-expanded={open === row.id}
              aria-controls={`payout-${row.id}`}
              onClick={() => setOpen(open === row.id ? null : row.id)}
              className="flex w-full flex-wrap items-center justify-between gap-3 rounded-lg p-4 text-left hover:bg-ivory"
            >
              <span>
                <span className="block font-semibold">{row.label}</span>
                <span className="mt-1 block text-sm text-ink-soft">
                  {row.status} · Difference: {usd(row.difference)}
                </span>
              </span>
              <span className="text-sm text-copper-deep underline underline-offset-4">
                {open === row.id ? 'Close details' : 'Review payout'}
              </span>
            </button>
            <div
              id={`payout-${row.id}`}
              hidden={open !== row.id}
              className="border-t border-line p-4"
            >
              <p className="t-label mb-4 text-ink-mute">
                {scopeName} · Synthetic statement comparison
              </p>
              <dl className="grid gap-4 sm:grid-cols-3">
                {[
                  ['Expected payout', row.expected],
                  ['Reported payout', row.reported],
                  ['Difference', row.difference],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-ink-soft">{label}</dt>
                    <dd className="mt-1 font-semibold tabular-nums">{usd(Number(value))}</dd>
                  </div>
                ))}
              </dl>
              <p className="t-body mt-4">{row.note}</p>
              {row.difference !== 0 && (
                <p className="t-body mt-3">
                  {row.id === 'direct'
                    ? 'Next step: check the following settlement period before treating this as a missing payout.'
                    : 'Next step: compare the order report with the payout statement and review fees, refunds and adjustments. The cause is not known in this example.'}
                </p>
              )}
              <p className="t-caption mt-3">
                This is a sample investigation, not a live transaction record. No customer data is
                connected.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
