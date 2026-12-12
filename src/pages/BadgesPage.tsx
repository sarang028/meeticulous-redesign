import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react'
import { EXPERTS_DATA, HOST_BADGES } from '../data/experts'
import { PageMeta } from '../components/ui/PageMeta'
import { SectionEyebrow } from '../components/ui/MotionReveal'
import {
  HostBadgeArtwork,
  OfficialGoogleMark,
  OfficialLinkedInMark,
  ReliableHostShieldMark,
} from '../components/badges/HostBadgeArtwork'

export const BadgesPage: React.FC = () => {
  const shubham = EXPERTS_DATA[0]

  return (
    <main id="main-content">
      <PageMeta
        title="Host Badges — Google Verified, LinkedIn Verified & Reliable Host"
        description="Inspect the three official Meeticulous host trust badges, exact eligibility criteria, and visual verification preview."
      />

      <section className="border-b border-[#E8DFDB] bg-editorial-grid py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow>Host Credentials · Reference Showcase</SectionEyebrow>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-[-0.035em] text-[#24171C] sm:text-6xl">
            Verified trust signals on every host profile.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6F6065] sm:text-lg">
            Meeticulous displays three distinct host trust credentials so guests know who they are booking with before paying upfront.
          </p>

          {/* Reference Host Header (Shubham Datarkar) */}
          <div className="mt-8 flex flex-col justify-between gap-5 rounded-[28px] border border-[#E8DFDB] bg-white p-6 shadow-xs sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-center gap-4">
              <img
                src={shubham.photo}
                alt={shubham.name}
                className="h-16 w-16 rounded-full border-2 border-[#F4DFE5] object-cover"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-extrabold text-[#24171C]">{shubham.name}</h2>
                  <span className="rounded-full bg-[#F4DFE5] px-2.5 py-0.5 text-[11px] font-bold text-[#970D38]">
                    All 3 badges earned
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-[#6F6065]">
                  {shubham.title} · {shubham.location} · {shubham.bookingsCount} verified bookings
                </p>
              </div>
            </div>
            <Link
              to="/sndatarkar"
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#970D38] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#720B2D] sm:self-auto"
            >
              View Host Profile
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3D Interactive Badge Showcase Cards */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3" style={{ perspective: '1200px' }}>
            {HOST_BADGES.map((badge) => (
              <article
                key={badge.slug}
                className="group relative flex flex-col justify-between rounded-[28px] border border-[#E8DFDB] bg-white p-7 shadow-xs transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_56px_rgba(114,11,45,0.13)]"
              >
                <div>
                  {/* Elevated 3D Emblem Stage */}
                  <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-[#E8DFDB] bg-gradient-to-br from-[#FCF9F5] via-[#F4DFE5]/45 to-[#F6EFE7]">
                    <div
                      className="transition-transform duration-500 ease-out group-hover:scale-110 group-hover:[transform:rotateY(12deg)_rotateX(-6deg)]"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <HostBadgeArtwork slug={badge.slug} size="lg" useOfficialAsset />
                    </div>
                    {/* Crisp Vector Companion Mark */}
                    <div className="absolute right-3 top-3 rounded-xl border border-[#E8DFDB] bg-white/90 p-1.5 shadow-xs">
                      {badge.slug === 'google-verified' && <OfficialGoogleMark className="h-5 w-5" />}
                      {badge.slug === 'linkedin-verified' && <OfficialLinkedInMark className="h-5 w-5" />}
                      {badge.slug === 'reliable-host' && <ReliableHostShieldMark className="h-5 w-5" />}
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#970D38]">
                      {badge.subtitle}
                    </span>
                    <h2 className="mt-1.5 text-2xl font-extrabold text-[#24171C]">{badge.name}</h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6F6065]">
                      {badge.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2 border-t border-[#E8DFDB] pt-4 text-xs text-[#24171C]">
                    {badge.criteria.map((c) => (
                      <li key={c} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#27845C]" aria-hidden="true" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-6 rounded-xl bg-[#FCF9F5] p-3 text-[11px] leading-relaxed text-[#6F6065]">
                  <Info className="mr-1 inline h-3.5 w-3.5 text-[#970D38]" aria-hidden="true" />
                  {badge.verificationNote}
                </p>
              </article>
            ))}
          </div>

          {/* Clear Non-Endorsement & Verification Boundary Notice */}
          <div className="mt-12 rounded-[24px] border border-[#E8DFDB] bg-[#F6EFE7]/75 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#970D38]" aria-hidden="true" />
              <div>
                <h3 className="text-lg font-bold text-[#24171C]">
                  Visual reproduction vs. independent verification
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6F6065]">
                  The Google Verified, LinkedIn Verified, and Reliable Host badges displayed here reproduce the official Meeticulous badge assets and published eligibility criteria stored locally in this project. Displaying them in this redesign concept demonstrates UI presentation only and does not imply endorsement by Google LLC or LinkedIn Corporation, nor independent background verification by this demo site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
