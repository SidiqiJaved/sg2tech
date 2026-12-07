import { useId, useState, type ReactNode } from 'react'
import type { DemoKey } from '@/content/product'

/**
 * Interactive samples of each module, built from invented sample data. They show the kinds of
 * screens and actions the product has (filters, ranking, approvals, checklists, hour review).
 * Nothing is saved or sent. Colours come from tokens only.
 */

const money = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const num = (n: number) => n.toLocaleString('en-US')
const hours = (n: number) => `${n.toLocaleString('en-US', { maximumFractionDigits: 1 })} h`

const places = [
  {
    id: 'downtown',
    name: 'Downtown',
    sales: 148200,
    last: 139900,
    orders: 5890,
    buys: 31200,
    done: 4,
    rec: 212,
    appr: 190,
  },
  {
    id: 'airport',
    name: 'Airport',
    sales: 201400,
    last: 214800,
    orders: 7120,
    buys: 42800,
    done: 3,
    rec: 264,
    appr: 240,
  },
  {
    id: 'harbor',
    name: 'Harbor',
    sales: 117600,
    last: 98400,
    orders: 4310,
    buys: 25100,
    done: 5,
    rec: 168,
    appr: 122,
  },
  {
    id: 'westside',
    name: 'Westside',
    sales: 96900,
    last: 90200,
    orders: 3580,
    buys: 21300,
    done: 2,
    rec: 140,
    appr: 98,
  },
]
type Place = (typeof places)[number]
const total = (pick: (p: Place) => number, only: string) =>
  places.filter((p) => only === 'all' || p.id === only).reduce((sum, p) => sum + pick(p), 0)

function LocationSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const id = useId()
  return (
    <div className="demo-field">
      <label htmlFor={id}>Location</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="all">All locations</option>
        {places.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  )
}

function Figure({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="demo-figure">
      <dt>{label}</dt>
      <dd>{value}</dd>
      {note && <p>{note}</p>}
    </div>
  )
}

function Overview() {
  const [where, setWhere] = useState('all')
  const t = (pick: (p: Place) => number) => total(pick, where)
  return (
    <>
      <LocationSelect value={where} onChange={setWhere} />
      <div className="demo-grid" aria-live="polite">
        <section aria-label="Financial Analytics">
          <h4>Financial Analytics</h4>
          <dl>
            <Figure label="Recorded sales" value={money(t((p) => p.sales))} />
            <Figure label="Recorded orders" value={num(t((p) => p.orders))} />
          </dl>
        </section>
        <section aria-label="Purchases">
          <h4>Purchases</h4>
          <dl>
            <Figure label="Recorded purchases" value={money(t((p) => p.buys))} />
          </dl>
        </section>
        <section aria-label="Inspections">
          <h4>Inspections</h4>
          <dl>
            <Figure label="Completed inspections" value={num(t((p) => p.done))} />
          </dl>
        </section>
        <section aria-label="Team and hours">
          <h4>Team &amp; Hours</h4>
          <dl>
            <Figure label="Recorded hours" value={hours(t((p) => p.rec))} />
            <Figure label="Approved hours" value={hours(t((p) => p.appr))} />
          </dl>
        </section>
      </div>
    </>
  )
}

function Financial() {
  const [where, setWhere] = useState('all')
  const [mode, setMode] = useState<'percent' | 'fixed'>('percent')
  const sales = total((p) => p.sales, where)
  const last = total((p) => p.last, where)
  const orders = total((p) => p.orders, where)
  const count = where === 'all' ? places.length : 1
  const royalty = mode === 'percent' ? sales * 0.05 : 1500 * count
  const change = ((sales - last) / last) * 100
  const ranked = [...places].sort((a, b) => b.sales - a.sales)
  const name = useId()
  return (
    <>
      <LocationSelect value={where} onChange={setWhere} />
      <dl className="demo-figures" aria-live="polite">
        <Figure
          label="Recorded sales"
          value={money(sales)}
          note={`${change >= 0 ? '+' : ''}${change.toFixed(1)}% vs same dates last year`}
        />
        <Figure label="Recorded orders" value={num(orders)} />
        <Figure label="Sales per recorded order" value={`$${(sales / orders).toFixed(2)}`} />
      </dl>
      <h4>Location ranking</h4>
      <table className="demo-table">
        <thead>
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">Location</th>
            <th scope="col" className="num">
              Recorded sales
            </th>
          </tr>
        </thead>
        <tbody>
          {ranked.map((p, i) => (
            <tr key={p.id} data-active={where === p.id || undefined}>
              <td>{i + 1}</td>
              <th scope="row">{p.name}</th>
              <td className="num">{money(p.sales)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <fieldset className="demo-choice">
        <legend>Royalty for the selection</legend>
        <label>
          <input
            type="radio"
            name={name}
            checked={mode === 'percent'}
            onChange={() => setMode('percent')}
          />
          Percentage (5% of recorded sales)
        </label>
        <label>
          <input
            type="radio"
            name={name}
            checked={mode === 'fixed'}
            onChange={() => setMode('fixed')}
          />
          Fixed amount ($1,500 per location)
        </label>
        <p aria-live="polite">
          Royalty: <strong>{money(royalty)}</strong>
        </p>
      </fieldset>
    </>
  )
}

type Status = 'Awaiting approval' | 'Ready to pay' | 'Payment recorded' | 'Rejected'
const initialBuys: {
  id: number
  supplier: string
  category: string
  where: string
  amount: number
  receipt: boolean
  status: Status
  reason?: string
}[] = [
  {
    id: 1,
    supplier: 'Supplier A',
    category: 'Food',
    where: 'Downtown',
    amount: 2480,
    receipt: true,
    status: 'Awaiting approval',
  },
  {
    id: 2,
    supplier: 'Supplier B',
    category: 'Packaging',
    where: 'Airport',
    amount: 640,
    receipt: false,
    status: 'Awaiting approval',
  },
  {
    id: 3,
    supplier: 'Supplier C',
    category: 'Equipment',
    where: 'Harbor',
    amount: 1920,
    receipt: true,
    status: 'Ready to pay',
  },
  {
    id: 4,
    supplier: 'Supplier A',
    category: 'Food',
    where: 'Westside',
    amount: 1310,
    receipt: true,
    status: 'Payment recorded',
  },
]
const reasons = ['Missing receipt', 'Over the approval limit', 'Wrong category']

function Purchases() {
  const [rows, setRows] = useState(initialBuys)
  const [filter, setFilter] = useState<Status | 'All'>('All')
  const set = (id: number, patch: Partial<(typeof rows)[number]>) =>
    setRows((r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const statuses: Status[] = ['Awaiting approval', 'Ready to pay', 'Payment recorded', 'Rejected']
  const shown = rows.filter((r) => filter === 'All' || r.status === filter)
  const group = useId()
  return (
    <>
      <p aria-live="polite" className="demo-summary">
        {rows.length} purchases, {money(rows.reduce((s, r) => s + r.amount, 0))} recorded.{' '}
        {rows.filter((r) => !r.receipt).length} without a receipt.
      </p>
      <fieldset className="demo-chips">
        <legend className="sr-only">Show purchases</legend>
        {(['All', ...statuses] as const).map((s) => (
          <label key={s}>
            <input type="radio" name={group} checked={filter === s} onChange={() => setFilter(s)} />
            <span>
              {s} ({s === 'All' ? rows.length : rows.filter((r) => r.status === s).length})
            </span>
          </label>
        ))}
      </fieldset>
      <ul className="demo-rows">
        {shown.map((r) => (
          <li key={r.id}>
            <div>
              <strong>{r.supplier}</strong> · {r.category} · {r.where}
              <br />
              {money(r.amount)} · {r.receipt ? 'Receipt attached' : 'No receipt'} ·{' '}
              <span className="demo-status">{r.status}</span>
              {r.reason && <> ({r.reason})</>}
            </div>
            <div className="demo-actions">
              {r.status === 'Awaiting approval' && (
                <>
                  <button type="button" onClick={() => set(r.id, { status: 'Ready to pay' })}>
                    Approve
                    <span className="sr-only">
                      {' '}
                      {r.supplier} {money(r.amount)}
                    </span>
                  </button>
                  <label className="demo-reject">
                    <span className="sr-only">
                      Reason to reject {r.supplier} {money(r.amount)}
                    </span>
                    <select
                      value=""
                      onChange={(e) => set(r.id, { status: 'Rejected', reason: e.target.value })}
                    >
                      <option value="">Reject…</option>
                      {reasons.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              {r.status === 'Ready to pay' && (
                <button type="button" onClick={() => set(r.id, { status: 'Payment recorded' })}>
                  Record payment
                  <span className="sr-only">
                    {' '}
                    for {r.supplier} {money(r.amount)}
                  </span>
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="demo-note">Payments are recorded, not made. No money moves.</p>
    </>
  )
}

type Mark = 'Pass' | 'Needs attention' | 'Not applicable' | ''
const items = [
  'Hand wash station stocked',
  'Walk-in cooler temperature logged',
  'Floors and exits clear',
  'Menu boards current',
  'Closing checklist signed',
]
const marks: Exclude<Mark, ''>[] = ['Pass', 'Needs attention', 'Not applicable']

function Inspections() {
  const [result, setResult] = useState<Mark[]>(items.map(() => ''))
  const id = useId()
  const follow = items.filter((_, i) => result[i] === 'Needs attention')
  return (
    <>
      <ol className="demo-rows">
        {items.map((item, i) => (
          <li key={item}>
            <fieldset className="demo-choice demo-inline">
              <legend>{item}</legend>
              {marks.map((m) => (
                <label key={m}>
                  <input
                    type="radio"
                    name={`${id}-${i}`}
                    checked={result[i] === m}
                    onChange={() => setResult((r) => r.map((x, k) => (k === i ? m : x)))}
                  />
                  {m}
                </label>
              ))}
            </fieldset>
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="demo-summary">
        {result.filter((r) => r).length} of {items.length} answered.{' '}
        {follow.length
          ? `${follow.length} follow-up${follow.length > 1 ? 's' : ''} created, due in 7 days: ${follow.join(', ')}.`
          : 'No follow-ups.'}
      </div>
      <p className="demo-note">Results are internal records, not official inspections.</p>
    </>
  )
}

type Entry = {
  id: number
  who: string
  role: string
  where: string
  h: number
  state: 'Entered' | 'Approved' | 'Returned' | 'Voided'
}
const initialHours: Entry[] = [
  { id: 1, who: 'Team member A', role: 'Cook', where: 'Downtown', h: 7.5, state: 'Entered' },
  { id: 2, who: 'Team member B', role: 'Cashier', where: 'Airport', h: 6, state: 'Entered' },
  { id: 3, who: 'Team member C', role: 'Shift lead', where: 'Harbor', h: 8.5, state: 'Entered' },
  { id: 4, who: 'Team member D', role: 'Server', where: 'Westside', h: 5, state: 'Approved' },
]

function Team() {
  const [rows, setRows] = useState(initialHours)
  const set = (id: number, state: Entry['state']) =>
    setRows((r) => r.map((x) => (x.id === id ? { ...x, state } : x)))
  const live = rows.filter((r) => r.state !== 'Voided')
  return (
    <>
      <dl className="demo-figures" aria-live="polite">
        <Figure label="Recorded hours" value={hours(live.reduce((s, r) => s + r.h, 0))} />
        <Figure
          label="Approved hours"
          value={hours(rows.filter((r) => r.state === 'Approved').reduce((s, r) => s + r.h, 0))}
        />
        <Figure
          label="Awaiting review"
          value={String(rows.filter((r) => r.state === 'Entered').length)}
        />
      </dl>
      <ul className="demo-rows">
        {rows.map((r) => (
          <li key={r.id}>
            <div>
              <strong>{r.who}</strong> · {r.role} · {r.where}
              <br />
              {hours(r.h)} · <span className="demo-status">{r.state}</span>
            </div>
            {r.state === 'Entered' && (
              <div className="demo-actions">
                <button type="button" onClick={() => set(r.id, 'Approved')}>
                  Approve<span className="sr-only"> {r.who}</span>
                </button>
                <button type="button" onClick={() => set(r.id, 'Returned')}>
                  Return for correction<span className="sr-only"> {r.who}</span>
                </button>
                <button type="button" onClick={() => set(r.id, 'Voided')}>
                  Void<span className="sr-only"> {r.who}</span>
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
      <p className="demo-note">Hours are recorded, not paid. This is not payroll.</p>
    </>
  )
}

const views: Record<DemoKey, { title: string; body: () => ReactNode }> = {
  overview: { title: 'Business overview', body: () => <Overview /> },
  'financial-analytics': { title: 'Financial Analytics', body: () => <Financial /> },
  purchases: { title: 'Purchases', body: () => <Purchases /> },
  inspections: { title: 'Inspections', body: () => <Inspections /> },
  'team-and-hours': { title: 'Team & Hours', body: () => <Team /> },
}

export function ProductDemo({ name }: { name: DemoKey }) {
  const [run, setRun] = useState(0)
  const { title, body } = views[name]
  return (
    <div className="demo" role="group" aria-label={`Interactive sample: ${title}`}>
      <div className="demo-bar">
        <span>{title} · Sample data, nothing is saved</span>
        <button type="button" onClick={() => setRun((n) => n + 1)}>
          Reset
        </button>
      </div>
      <div className="demo-body" key={run}>
        {body()}
      </div>
    </div>
  )
}
