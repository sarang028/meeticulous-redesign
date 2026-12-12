import React, { useMemo, useState } from 'react'
import { Check, Copy, MessageSquareText, Search } from 'lucide-react'
import { MESSAGE_TEMPLATES } from '../data/resources'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const CATEGORIES = [
  'All',
  'Confirmation',
  'Reminder',
  'Cancellation',
  'Reschedule',
  'Follow-up',
  'Away Message',
  'Payment Reminder',
] as const

export const TemplatesPage: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [query, setQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  // Editable placeholders that live-populate every template
  const [clientName, setClientName] = useState('Rohan')
  const [serviceName, setServiceName] = useState('Dental Consultation')
  const [dateVal, setDateVal] = useState('Dec 18')
  const [timeVal, setTimeVal] = useState('11:30 AM')
  const [amountVal, setAmountVal] = useState('₹1,200')
  const [linkVal, setLinkVal] = useState('meeticulous.com/you')

  const hydrate = (body: string) =>
    body
      .split('{{ClientName}}')
      .join(clientName || '[Client Name]')
      .split('{{ServiceName}}')
      .join(serviceName || '[Service]')
      .split('{{Date}}')
      .join(dateVal || '[Date]')
      .split('{{Time}}')
      .join(timeVal || '[Time]')
      .split('{{Amount}}')
      .join(amountVal || '[Amount]')
      .split('{{Link}}')
      .join(linkVal || '[Booking Link]')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MESSAGE_TEMPLATES.filter((t) => {
      const catOk = category === 'All' || t.category === category
      const qOk =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q) ||
        t.channel.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [category, query])

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedId(id)
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200)
    } catch {
      setCopiedId(id)
    }
  }

  return (
    <main id="main-content">
      <PageMeta
        title="Free Message & Policy Templates (WhatsApp, Email, Hindi)"
        description="Copy-paste appointment confirmation, reminder, cancellation, reschedule, follow-up, away, and payment reminder templates with live editable placeholders."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Free Templates Library · Copy &amp; Customize</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
            Ready-to-send appointment &amp; payment messages.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
            Personalize the fields below once—every WhatsApp, email, SMS, and Hinglish script updates automatically for one-click copying.
          </p>

          {/* Editable Placeholder Bar */}
          <div className="mt-8 rounded-3xl border border-[#E8DFDB] bg-white p-5 shadow-xs">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#970D38]">
              Customize template placeholders live
            </p>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: 'Client Name', value: clientName, set: setClientName },
                { label: 'Service', value: serviceName, set: setServiceName },
                { label: 'Date', value: dateVal, set: setDateVal },
                { label: 'Time', value: timeVal, set: setTimeVal },
                { label: 'Amount', value: amountVal, set: setAmountVal },
                { label: 'Booking Link', value: linkVal, set: setLinkVal },
              ].map((field) => (
                <label key={field.label} className="block text-[11px] font-bold text-[#6F6065]">
                  {field.label}
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#E8DFDB] bg-[#FCF9F5] px-3 py-2 text-xs font-semibold text-[#24171C]"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Search & Category Controls */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    category === cat
                      ? 'bg-[#970D38] text-white'
                      : 'border border-[#E8DFDB] bg-white text-[#24171C] hover:border-[#970D38]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6065]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search message templates"
                placeholder="Search templates..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full border border-[#E8DFDB] bg-white py-2 pl-10 pr-4 text-xs"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tpl) => {
              const rendered = hydrate(tpl.body)
              const isCopied = copiedId === tpl.id
              return (
                <article
                  key={tpl.id}
                  className="flex flex-col justify-between rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F4DFE5] px-2.5 py-0.5 text-[10px] font-bold text-[#970D38]">
                        {tpl.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6F6065]">
                        <MessageSquareText className="h-3.5 w-3.5 text-[#27845C]" aria-hidden="true" />
                        {tpl.channel}
                      </span>
                    </div>
                    <h2 className="mt-3 text-lg font-bold text-[#24171C]">{tpl.title}</h2>
                    <p className="mt-3 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4 text-sm leading-relaxed text-[#24171C]">
                      {rendered}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(tpl.id, rendered)}
                    className={`mt-5 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                      isCopied
                        ? 'bg-[#27845C] text-white'
                        : 'bg-[#970D38] text-white hover:bg-[#720B2D]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Copied to clipboard
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy message
                      </>
                    )}
                  </button>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
