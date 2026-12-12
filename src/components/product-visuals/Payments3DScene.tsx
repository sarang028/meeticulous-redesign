import React, { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, IndianRupee, Lock, Receipt, Smartphone } from 'lucide-react'
import { formatINR } from '../../utils/format'

const UPI_METHODS = ['UPI QR / GPay', 'PhonePe', 'Cards / Netbanking']

export const Payments3DScene: React.FC = () => {
  const prefersReduced = useReducedMotion()
  const [stage, setStage] = useState<'idle' | 'processing' | 'paid'>(prefersReduced ? 'paid' : 'idle')
  const [method, setMethod] = useState(UPI_METHODS[0])
  const [amount, setAmount] = useState(1499)

  useEffect(() => {
    if (prefersReduced) return
    const run = () => {
      setStage('idle')
      const t1 = window.setTimeout(() => setStage('processing'), 1100)
      const t2 = window.setTimeout(() => setStage('paid'), 2100)
      return [t1, t2]
    }
    let timers = run()
    const loop = window.setInterval(() => {
      timers = run()
    }, 6800)
    return () => {
      timers.forEach((t) => clearTimeout(t))
      clearInterval(loop)
    }
  }, [prefersReduced])

  const platformFee = amount >= 300 ? 10 : 0

  return (
    <div
      className="relative overflow-hidden rounded-[28px] border border-[#E8DFDB] bg-gradient-to-br from-[#F6EFE7] via-[#FCF9F5] to-[#F4DFE5]/70 p-5 shadow-md sm:p-7"
      style={{ perspective: '1000px' }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#45091E] px-3 py-1 text-[11px] font-bold text-[#F4DFE5]">
          <Lock className="h-3 w-3 text-[#C6A46C]" aria-hidden="true" />
          Simulated Razorpay UPI Demo
        </span>
        <div className="flex gap-1.5">
          {[699, 1499, 2500].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setAmount(val)
                setStage('paid')
              }}
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums transition ${
                amount === val
                  ? 'bg-[#970D38] text-white'
                  : 'bg-white text-[#6F6065] hover:text-[#970D38]'
              }`}
            >
              {formatINR(val)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-12 md:items-center">
        {/* 3D Tilted Checkout Card */}
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : { rotateY: stage === 'paid' ? -4 : -8, rotateX: stage === 'paid' ? 2 : 5 }
          }
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-[#E8DFDB] bg-white p-5 shadow-[0_24px_44px_rgba(69,9,30,0.14)] md:col-span-7"
        >
          <div className="flex items-center justify-between border-b border-[#E8DFDB] pb-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#6F6065]">
                Demo Checkout
              </p>
              <p className="text-sm font-bold text-[#24171C]">Funnel Teardown · 45 min</p>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4DFE5] text-[#970D38]">
              <IndianRupee className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>

          <div className="mt-3 space-y-1.5 text-xs tabular-nums">
            <div className="flex justify-between text-[#6F6065]">
              <span>Service fee</span>
              <span className="font-semibold text-[#24171C]">{formatINR(amount)}</span>
            </div>
            <div className="flex justify-between text-[#6F6065]">
              <span>Guest Platform Fee (GST incl.)</span>
              <span className="font-semibold text-[#24171C]">{formatINR(platformFee)}</span>
            </div>
            <div className="flex justify-between border-t border-[#E8DFDB] pt-2 text-sm font-extrabold text-[#24171C]">
              <span>Total payable</span>
              <span className="text-[#970D38]">{formatINR(amount + platformFee)}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {UPI_METHODS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMethod(m)
                  setStage('paid')
                }}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  method === m
                    ? 'border-[#970D38] bg-[#F4DFE5]/65 text-[#970D38]'
                    : 'border-[#E8DFDB] bg-[#FCF9F5] text-[#6F6065]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setStage('processing')
              window.setTimeout(() => setStage('paid'), 650)
            }}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#970D38] py-2.5 text-xs font-bold text-white transition hover:bg-[#720B2D]"
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            {stage === 'processing'
              ? 'Verifying UPI Demo…'
              : stage === 'paid'
                ? 'Replay Simulated Checkout'
                : `Simulate Pay ${formatINR(amount + platformFee)}`}
          </button>
        </motion.div>

        {/* Floating Digital Receipt */}
        <motion.div
          animate={{
            opacity: stage === 'paid' ? 1 : 0.45,
            y: stage === 'paid' ? 0 : 12,
            scale: stage === 'paid' ? 1 : 0.96,
          }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[#45091E]/15 bg-[#45091E] p-5 text-white shadow-[0_24px_48px_rgba(69,9,30,0.3)] md:col-span-5"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C6A46C]">
              <Receipt className="h-3.5 w-3.5" aria-hidden="true" />
              Digital Receipt
            </span>
            <motion.div
              animate={stage === 'paid' ? { scale: [0.8, 1.12, 1] } : { scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <CheckCircle2 className="h-6 w-6 text-[#27845C]" aria-hidden="true" />
            </motion.div>
          </div>
          <p className="mt-3 text-2xl font-extrabold tabular-nums">
            {formatINR(amount + platformFee)}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#27845C]">
            {stage === 'processing' ? 'Awaiting UPI handshake…' : 'Confirmed · Demonstration only'}
          </p>
          <div className="mt-4 space-y-1.5 border-t border-white/15 pt-3 text-[11px] text-[#F4DFE5]/85 tabular-nums">
            <div className="flex justify-between">
              <span>Method</span>
              <span>{method}</span>
            </div>
            <div className="flex justify-between">
              <span>Pro Commission</span>
              <span className="font-bold text-white">0% (₹0)</span>
            </div>
            <div className="flex justify-between">
              <span>Platform Fee GST</span>
              <span>₹1.53 (18% of ₹8.47)</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
