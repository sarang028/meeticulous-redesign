import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { MemoryRouter } from 'react-router-dom'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { calculateGST, calculateNoShowLoss, calculatePlanEarnings } from '../src/utils/format'
import { INDUSTRIES_DATA } from '../src/data/industries'
import { BLOG_ARTICLES, GLOSSARY_ENTRIES } from '../src/data/resources'
import { HOST_BADGES } from '../src/data/experts'

function renderAt(initialRoute: string) {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>,
  )
}

describe('Meeticulous Redesign — Core Calculators', () => {
  it('computes accurate no-show monthly and annual revenue losses', () => {
    const res = calculateNoShowLoss(40, 1200, 18)
    expect(res.monthlyLoss).toBe(8640)
    expect(res.annualLoss).toBe(103680)
  })

  it('computes exclusive and inclusive GST accurately', () => {
    const excl = calculateGST(1000, 18, 'exclusive')
    expect(excl.baseAmount).toBe(1000)
    expect(excl.gstAmount).toBe(180)
    expect(excl.totalAmount).toBe(1180)

    const incl = calculateGST(1180, 18, 'inclusive')
    expect(Math.round(incl.baseAmount)).toBe(1000)
    expect(Math.round(incl.gstAmount)).toBe(180)
  })

  it('compares Starter 9% vs Pro 0% annual net earnings accurately', () => {
    const earn = calculatePlanEarnings(2000, 20, 2.4, 'annual')
    expect(earn.monthlyGross).toBe(40000)
    expect(earn.annualGross).toBe(480000)
    expect(earn.annualProSavings).toBeGreaterThan(30000)
  })
})

describe('Meeticulous Redesign — Navigation & Routing', () => {
  it('renders homepage hero and opens/dismisses Features mega menu with Escape', () => {
    renderAt('/')
    expect(screen.getByText(/your best work\./i)).toBeInTheDocument()

    const featuresBtn = screen.getByRole('button', { name: /features/i })
    fireEvent.click(featuresBtn)
    expect(screen.getByRole('region', { name: /features submenu/i })).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('region', { name: /features submenu/i })).not.toBeInTheDocument()
  })

  it('toggles mobile navigation drawer cleanly', () => {
    renderAt('/')
    const openMenuBtn = screen.getByRole('button', { name: /open navigation menu/i })
    fireEvent.click(openMenuBtn)
    expect(screen.getByRole('link', { name: /become a host \(free\)/i })).toBeInTheDocument()
  })

  it('redirects legacy hash link /#features to Features page', async () => {
    renderAt('/#features')
    await waitFor(() => {
      expect(screen.getByText(/Less admin\./i)).toBeInTheDocument()
    })
  })

  it('loads all 30 verified glossary terms', () => {
    expect(GLOSSARY_ENTRIES.length).toBe(30)
    renderAt('/glossary')
    expect(screen.getByText(/Showing 30 of 30 terms/i)).toBeInTheDocument()
  })
})

describe('Meeticulous Redesign — Marketplace, Booking Flow & Templates', () => {
  it('filters expert marketplace services via search', () => {
    renderAt('/explore')
    expect(screen.getByText('System Design Session')).toBeInTheDocument()

    const searchInput = screen.getByRole('searchbox', { name: /search services or experts/i })
    fireEvent.change(searchInput, { target: { value: 'SEO Consultation' } })
    expect(screen.getByText('SEO Consultation')).toBeInTheDocument()
    expect(screen.queryByText('System Design Session')).not.toBeInTheDocument()

    fireEvent.change(searchInput, { target: { value: 'nonexistent-xyz-service' } })
    expect(screen.getByText(/No matching services found/i)).toBeInTheDocument()
  })

  it('validates booking inputs and completes simulated checkout', async () => {
    renderAt('/book/aastha-nikhare/demo-system-design-session')
    fireEvent.click(screen.getByRole('button', { name: /enter booking details/i }))

    // Attempt proceed with empty fields -> validation errors appear
    fireEvent.click(screen.getByRole('button', { name: /review & simulated checkout/i }))
    expect(screen.getByText(/please enter your full name/i)).toBeInTheDocument()

    // Fill valid inputs
    fireEvent.change(screen.getByLabelText(/full name/i), { target: { value: 'Rohan Kulkarni' } })
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'rohan@example.com' } })
    fireEvent.change(screen.getByLabelText(/indian mobile number/i), { target: { value: '9876543210' } })
    fireEvent.click(screen.getByRole('button', { name: /review & simulated checkout/i }))

    // Confirm simulated payment
    const submitBtn = screen.getByRole('button', { name: /simulate pay/i })
    fireEvent.click(submitBtn)

    await waitFor(
      () => {
        expect(screen.getByText(/Demo Booking Confirmed!/i)).toBeInTheDocument()
      },
      { timeout: 2000 },
    )
  })

  it('copies message templates to clipboard with feedback', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.assign(navigator, { clipboard: { writeText } })

    renderAt('/templates')
    const copyButtons = screen.getAllByRole('button', { name: /copy message/i })
    fireEvent.click(copyButtons[0])

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1)
      expect(screen.getByText(/copied to clipboard/i)).toBeInTheDocument()
    })
  })
})

describe('Meeticulous Redesign — Local Asset Integrity', () => {
  it('verifies every referenced industry, blog, and badge asset exists on disk', () => {
    const publicDir = path.resolve(process.cwd(), 'public')

    INDUSTRIES_DATA.forEach((ind) => {
      const fullPath = path.join(publicDir, ind.image.replace(/^\//, ''))
      expect(fs.existsSync(fullPath), `Missing industry asset: ${ind.image}`).toBe(true)
    })

    BLOG_ARTICLES.forEach((art) => {
      const fullPath = path.join(publicDir, art.image.replace(/^\//, ''))
      expect(fs.existsSync(fullPath), `Missing blog asset: ${art.image}`).toBe(true)
    })

    HOST_BADGES.forEach((badge) => {
      const fullPath = path.join(publicDir, badge.assetPath.replace(/^\//, ''))
      expect(fs.existsSync(fullPath), `Missing badge asset: ${badge.assetPath}`).toBe(true)
    })

    expect(fs.existsSync(path.join(publicDir, 'brand/mt-wordmark-full-color.svg'))).toBe(true)
    expect(fs.existsSync(path.join(publicDir, 'brand/mt-wordmark-inverse.svg'))).toBe(true)
    expect(fs.existsSync(path.join(publicDir, 'brand/ee-favicon.svg'))).toBe(true)
  })
})
