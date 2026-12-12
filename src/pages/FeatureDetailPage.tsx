import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { FEATURES_DATA, FEATURE_BY_SLUG } from '../data/features'
import type { FeatureSlug } from '../types'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'
import { FeatureVisualRouter } from '../components/product-visuals/FeatureVisualRouter'

export const FeatureDetailPage: React.FC<{ forcedSlug?: FeatureSlug }> = ({ forcedSlug }) => {
  const { slug } = useParams<{ slug: string }>()
  const resolvedSlug = (forcedSlug || slug || 'online-scheduling') as FeatureSlug
  const feature = FEATURE_BY_SLUG[resolvedSlug] || FEATURES_DATA[0]

  return (
    <main id="main-content">
      <PageMeta title={feature.name} description={feature.tagline} />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <Link
            to="/features"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All 10 Features
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionEyebrow>{feature.planAvailability}</SectionEyebrow>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
                {feature.name}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#24171C]">{feature.tagline}</p>
              <p className="mt-3 text-base leading-relaxed text-[#6F6065]">{feature.summary}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-full bg-[#970D38] px-6 py-3 text-sm font-bold text-white hover:bg-[#720B2D]"
                >
                  Try interactive demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/pricing"
                  className="rounded-full border border-[#D9CBD0] bg-white px-6 py-3 text-sm font-bold text-[#24171C]"
                >
                  Compare plans
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <FeatureVisualRouter slug={feature.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[#24171C]">Key capabilities</h2>
            <ul className="mt-5 space-y-3">
              {feature.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#E8DFDB] bg-white p-4 text-sm text-[#24171C]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#27845C]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-2xl font-extrabold text-[#24171C]">How it works step by step</h2>
            <div className="mt-5 space-y-3">
              {feature.workflowSteps.map((step, idx) => (
                <div
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-4"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#970D38] text-xs font-bold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#24171C]">{step.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#6F6065]">{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature FAQs */}
      {feature.faqs.length > 0 && (
        <section className="border-t border-[#E8DFDB] bg-[#F6EFE7]/60 py-14">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-2xl font-extrabold text-[#24171C]">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {feature.faqs.map((f) => (
                <details
                  key={f.q}
                  className="rounded-2xl border border-[#E8DFDB] bg-white p-5"
                  open
                >
                  <summary className="cursor-pointer text-sm font-bold text-[#24171C]">
                    {f.q}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#6F6065]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}
