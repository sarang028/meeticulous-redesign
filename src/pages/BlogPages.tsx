import React, { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, Search } from 'lucide-react'
import { BLOG_ARTICLES } from '../data/resources'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'

const BLOG_CATEGORIES = [
  'All',
  'Client Growth',
  'Digital Products',
  'Consultants & Firms',
  'Wellness & Creators',
  'Product Guides',
] as const

export const BlogPage: React.FC = () => {
  const [category, setCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All')
  const [query, setQuery] = useState('')

  const featured = BLOG_ARTICLES[0]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BLOG_ARTICLES.filter((a) => {
      const catOk = category === 'All' || a.category === category
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [category, query])

  return (
    <main id="main-content">
      <PageMeta
        title="Editorial Blog — Playbooks for Indian Professionals"
        description="Guides on getting consulting clients, pricing digital products in India, running online yoga classes, and getting started on Meeticulous."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-18">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Editorial Guides · Demonstration Articles</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight text-[#24171C] sm:text-5xl">
            Playbooks for calm, booked-out service businesses.
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#6F6065] sm:text-base">
            Topics mirror Meeticulous’s public guide library; article copy below is clearly labeled demonstration editorial crafted for this redesign concept.
          </p>

          {/* Featured Article Hero */}
          <Link
            to={`/blog/${featured.slug}`}
            className="group mt-9 grid overflow-hidden rounded-[28px] border border-[#E8DFDB] bg-white shadow-xs transition hover:shadow-md lg:grid-cols-12"
          >
            <div className="h-64 overflow-hidden bg-[#F4DFE5] lg:col-span-6 lg:h-full">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-between p-7 lg:col-span-6 sm:p-10">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#970D38]">
                  <span className="rounded-full bg-[#F4DFE5] px-3 py-0.5">Featured Guide</span>
                  <span className="text-[#6F6065]">{featured.readTimeMinutes} min read</span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold text-[#24171C] group-hover:text-[#970D38] sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#6F6065] sm:text-base">
                  {featured.summary}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#970D38]">
                Read full guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    category === cat
                      ? 'bg-[#970D38] text-white'
                      : 'border border-[#E8DFDB] bg-white text-[#24171C]'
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
                aria-label="Search blog articles"
                placeholder="Search articles..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-full border border-[#E8DFDB] bg-white py-2 pl-10 pr-4 text-xs"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[#E8DFDB] bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="h-48 overflow-hidden bg-[#F4DFE5]">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-[#970D38]">{article.category}</span>
                      <span className="inline-flex items-center gap-1 text-[#6F6065]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {article.readTimeMinutes} min
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-xl font-bold text-[#24171C] group-hover:text-[#970D38]">
                      {article.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm text-[#6F6065]">{article.summary}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#970D38]">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const article = BLOG_ARTICLES.find((a) => a.slug === slug) || BLOG_ARTICLES[0]
  const related = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3)

  return (
    <main id="main-content" className="py-12 sm:py-16">
      <PageMeta title={article.title} description={article.summary} />

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6F6065] hover:text-[#970D38]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Blog
        </Link>

        <article className="mt-6 overflow-hidden rounded-[28px] border border-[#E8DFDB] bg-white shadow-xs">
          <div className="h-64 w-full overflow-hidden sm:h-96">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-7 sm:p-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="rounded-full bg-[#F4DFE5] px-3 py-1 text-[#970D38]">
                {article.category}
              </span>
              <span className="text-[#6F6065]">{article.readTimeMinutes} min read</span>
              <span className="rounded-full border border-[#E8DFDB] px-2.5 py-0.5 text-[#6F6065]">
                Demo Editorial Copy
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#24171C] sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-lg text-[#6F6065]">{article.summary}</p>

            <div className="mt-6 rounded-2xl border border-[#E8DFDB] bg-[#FCF9F5] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#970D38]">
                Key takeaways
              </p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#24171C]">
                {article.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-6">
              {article.sections.map((sec) => (
                <section key={sec.heading}>
                  <h2 className="text-xl font-bold text-[#24171C]">{sec.heading}</h2>
                  <div className="mt-2.5 space-y-3 text-base leading-relaxed text-[#6F6065]">
                    {sec.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>

        <div className="mt-12">
          <h2 className="text-xl font-extrabold text-[#24171C]">Related guides</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/blog/${r.slug}`}
                className="rounded-2xl border border-[#E8DFDB] bg-white p-4 hover:border-[#970D38]"
              >
                <span className="text-[10px] font-bold text-[#970D38]">{r.category}</span>
                <p className="mt-1 text-sm font-bold text-[#24171C]">{r.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
