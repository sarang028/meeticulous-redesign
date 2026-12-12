import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  Briefcase,
  Calculator,
  Heart,
  LifeBuoy,
  MessageSquareText,
  Newspaper,
  PieChart,
  Search,
} from 'lucide-react'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const RESOURCE_CARDS = [
  {
    title: 'No-Show Cost Calculator',
    category: 'Calculators',
    desc: 'See monthly and annual revenue lost to missed sessions and potential recovery.',
    href: '/tools/no-show-cost-calculator',
    icon: Calculator,
  },
  {
    title: 'GST Tax Calculator',
    category: 'Calculators',
    desc: 'Compute inclusive or exclusive GST with CGST, SGST, and IGST splits.',
    href: '/tools/gst-calculator',
    icon: Calculator,
  },
  {
    title: 'Earnings & Plan Calculator',
    category: 'Calculators',
    desc: 'Compare Starter (9%) vs Pro (0% appointment commission) annual take-home.',
    href: '/earnings-calculator',
    icon: Calculator,
  },
  {
    title: 'Booking & UPI Glossary (30 Terms)',
    category: 'Reference',
    desc: 'Plain-English definitions for buffer time, advance payment, lead time, and payouts.',
    href: '/glossary',
    icon: BookMarked,
  },
  {
    title: 'Free Message Templates',
    category: 'Templates',
    desc: 'Customizable WhatsApp, SMS, email, and Hinglish templates with 1-click copy.',
    href: '/templates',
    icon: MessageSquareText,
  },
  {
    title: 'Editorial Blog & Playbooks',
    category: 'Guides',
    desc: 'Practical guides on client acquisition, pricing digital products, and setup.',
    href: '/blog',
    icon: Newspaper,
  },
  {
    title: 'By the Numbers',
    category: 'Company',
    desc: 'Verified Meeticulous platform facts, pricing transparency, and architecture notes.',
    href: '/stats',
    icon: PieChart,
  },
  {
    title: 'Host Badges & Verification',
    category: 'Trust',
    desc: 'Explore Google Verified, LinkedIn Verified, and Reliable Host badge criteria.',
    href: '/badges',
    icon: Award,
  },
  {
    title: 'Wall of Love',
    category: 'Community',
    desc: '16 verbatim stories from real Meeticulous hosts across India.',
    href: '/wall-of-love',
    icon: Heart,
  },
  {
    title: 'Help Center & Docs',
    category: 'Support',
    desc: 'Searchable FAQs on guest OTP booking, Razorpay refunds, and host KYC payouts.',
    href: '/help',
    icon: LifeBuoy,
  },
  {
    title: 'Careers',
    category: 'Company',
    desc: 'Explore reference listings including Digital Marketeer, MERN Stack Developer, and Sales Associate.',
    href: '/careers',
    icon: Briefcase,
  },
  {
    title: 'How Meeticulous Works',
    category: 'Guides',
    desc: 'Interactive six-step walkthrough from setup to automatic bank payout.',
    href: '/how-it-works',
    icon: BookOpen,
  },
]

const CATS = ['All', 'Calculators', 'Reference', 'Templates', 'Guides', 'Trust', 'Community', 'Company', 'Support']

export const ResourcesHubPage: React.FC = () => {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return RESOURCE_CARDS.filter((c) => {
      const catOk = cat === 'All' || c.category === cat
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [query, cat])

  return (
    <main id="main-content">
      <PageMeta
        title="Resources Hub — Calculators, Glossary, Templates & Guides"
        description="Access free calculators, all 30 glossary terms, copy-paste WhatsApp templates, editorial guides, host badges, and documentation."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Resources Hub · Everything Free &amp; Open</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
            Tools, playbooks, and plain-English answers.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#6F6065] sm:text-lg">
            Built for independent professionals in India—use our calculators, message scripts, and glossary anytime, even before creating an account.
          </p>

          <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#E8DFDB] bg-white p-5 shadow-xs md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6065]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search resources"
                placeholder="Search calculators, templates, glossary, careers..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full border border-[#E8DFDB] bg-[#FCF9F5] py-2.5 pl-10 pr-4 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    cat === c ? 'bg-[#970D38] text-white' : 'bg-[#FCF9F5] text-[#6F6065]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#E8DFDB] bg-white p-6 shadow-xs transition hover:-translate-y-1 hover:border-[#970D38]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4DFE5] text-[#970D38] transition group-hover:bg-[#970D38] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#FCF9F5] px-2.5 py-0.5 text-[11px] font-bold text-[#6F6065]">
                        {item.category}
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-bold text-[#24171C] group-hover:text-[#970D38]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6F6065]">{item.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#970D38]">
                    Open resource
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </main>
  )
}
