"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  QrCode,
  ArrowRight,
  Utensils,
  Scissors,
  Hotel,
  Activity,
  Check,
  Printer,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { generateQRPNG } from "@/lib/qr/generator";

const EASE_CRAFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function MarketingHomePage() {
  const [activeStep, setActiveStep] = useState<number>(1);
  const [demoQRUrl, setDemoQRUrl] = useState<string>("");

  useEffect(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    generateQRPNG(`${origin}/s/the-artisan-bistro?spot=12`, "#1F1B16", 320).then((url) => {
      setDemoQRUrl(url);
    });
  }, []);

  const flowSteps = [
    {
      step: 1,
      code: "01",
      label: "Scan",
      caption: "Guest scans Spot 12. Menu opens under 150 KB with zero login",
    },
    {
      step: 2,
      code: "02",
      label: "Order",
      caption: "Specials and active offers appear first; rounds add to one visit tab",
    },
    {
      step: 3,
      code: "03",
      label: "Dispatch",
      caption: "Staff board chimes on arrival and prints 80mm thermal tickets",
    },
    {
      step: 4,
      code: "04",
      label: "Bill",
      caption: "One consolidated tab with configurable tax, UPI, or counter cash",
    },
    {
      step: 5,
      code: "05",
      label: "Close",
      caption: "Daily tender reconciliation, item velocity, and monthly forecast",
    },
  ];

  const industries = [
    {
      name: "Restaurants & cafes",
      spotTerm: "Tables & counters",
      desc: "Table QR tents, chef specials, multi-round ordering, and thermal kitchen tickets.",
      icon: Utensils,
    },
    {
      name: "Salons & spas",
      spotTerm: "Chairs & rooms",
      desc: "Chair QR tags, treatment add-ons, inclusive GST pricing, and desk settlement.",
      icon: Scissors,
    },
    {
      name: "Hotels & banquets",
      spotTerm: "Rooms & halls",
      desc: "In-room dining menus, housekeeping requests, and folio-linked bill settlement.",
      icon: Hotel,
    },
    {
      name: "Clinics & bays",
      spotTerm: "Bays & counters",
      desc: "Consultation bay QR codes, wellness packages, and itemized receipts.",
      icon: Activity,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex flex-col">
        {/* HERO SECTION */}
        <section className="pt-12 pb-20 md:pt-20 md:pb-28">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Copy */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_CRAFT }}
                className="lg:col-span-6 space-y-6 text-left"
              >
                <p className="font-mono text-xs text-muted-foreground tabular-nums">
                  01 · Spot ordering & visit billing
                </p>

                <h1 className="text-[clamp(40px,5.2vw,68px)] font-normal tracking-[-0.03em] text-foreground leading-[1.03]">
                  One scan per spot.
                  <br />
                  Orders to{" "}
                  <em className="font-serif italic text-brand font-normal">settled</em>{" "}
                  tab.
                </h1>

                <p className="text-lg text-muted-foreground max-w-[34rem] leading-[1.55]">
                  Built for tables, rooms, styling chairs, and clinic bays. Guests browse specials and send orders without an app or login while staff dispatch live tickets and close bills cleanly.
                </p>

                {/* Primary & Secondary Action */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <Link href="/signup">
                    <Button size="lg" className="w-full sm:w-auto gap-2">
                      Start free trial <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </Button>
                  </Link>
                  <Link href="/s/the-artisan-bistro?spot=12" target="_blank">
                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                      Open live Spot 12
                    </Button>
                  </Link>
                </div>

                {/* Quiet Fact Strip */}
                <div className="pt-6 border-t border-border flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-muted-foreground tabular-nums">
                  <span>0 app installs</span>
                  <span>Under 150 KB guest page</span>
                  <span>Configurable GST & UPI</span>
                </div>
              </motion.div>

              {/* Right: Tactile Spot Tent + Live Service Ticket Preview */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_CRAFT }}
                className="lg:col-span-6"
              >
                {/* Outer Recessed Warm Tray (radius 20, padding 12 -> inner radius 8/12) */}
                <div className="rounded-[20px] bg-secondary p-3 border border-border">
                  {/* Inner Paper Surface */}
                  <div className="rounded-[12px] bg-card border border-border p-5 sm:p-6 space-y-5 shadow-[0_8px_24px_rgba(28,25,23,0.05)]">
                    {/* Top Row: Signature Spot Tag & Step Indicator */}
                    <div className="flex items-center justify-between border-b border-border pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-[6px] bg-foreground text-primary-foreground font-mono text-xs font-medium tabular-nums">
                          Spot 12
                        </span>
                        <span className="text-xs text-muted-foreground font-mono tabular-nums">
                          The Artisan Bistro
                        </span>
                      </div>
                      <span className="text-xs font-mono text-brand tabular-nums">
                        {flowSteps[activeStep - 1].code} / 05
                      </span>
                    </div>

                    {/* 5-Stage Step Rail */}
                    <div className="grid grid-cols-5 gap-1.5 p-1 rounded-[10px] bg-secondary">
                      {flowSteps.map((s) => {
                        const isActive = activeStep === s.step;
                        return (
                          <button
                            key={s.step}
                            type="button"
                            onClick={() => setActiveStep(s.step)}
                            className={`py-2 px-1 rounded-[7px] text-xs font-medium transition-[background-color,color] duration-150 ease-craft ${
                              isActive
                                ? "bg-card text-foreground shadow-[0_1px_2px_rgba(28,25,23,0.06)]"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {s.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Preview Stage */}
                    <div className="min-h-[268px] flex flex-col justify-center">
                      <AnimatePresence mode="wait">
                        {activeStep === 1 && (
                          <motion.div
                            key="step-1"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE_CRAFT }}
                            className="flex flex-col sm:flex-row items-center gap-6 py-2"
                          >
                            <div className="p-3 rounded-[12px] border border-border bg-white shrink-0">
                              {demoQRUrl ? (
                                <img
                                  src={demoQRUrl}
                                  alt="QR code for Spot 12 at The Artisan Bistro"
                                  className="w-36 h-36 object-contain"
                                />
                              ) : (
                                <div className="w-36 h-36 flex items-center justify-center bg-secondary rounded-[8px]">
                                  <QrCode className="w-8 h-8 text-muted-foreground" strokeWidth={1.5} />
                                </div>
                              )}
                            </div>
                            <div className="space-y-2.5 text-center sm:text-left">
                              <span className="inline-block font-mono text-xs text-brand">
                                /s/the-artisan-bistro?spot=12
                              </span>
                              <h3 className="text-lg font-medium text-foreground">
                                Print once per table, room, or chair
                              </h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                Guests scan directly with their camera. The spot is pre-filled, with no login or download wall.
                              </p>
                            </div>
                          </motion.div>
                        )}

                        {activeStep === 2 && (
                          <motion.div
                            key="step-2"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE_CRAFT }}
                            className="space-y-3"
                          >
                            <div className="flex items-center justify-between px-3 py-2 rounded-[8px] bg-secondary border border-border text-xs">
                              <span className="font-medium text-foreground">
                                Today&apos;s special · Truffle Sourdough
                              </span>
                              <span className="font-mono text-brand tabular-nums">-₹30</span>
                            </div>

                            <div className="divide-y divide-border rounded-[10px] border border-border bg-background/50">
                              <div className="p-3.5 flex items-center justify-between">
                                <div>
                                  <p className="text-sm font-medium text-foreground">Spanish Vanilla Latte</p>
                                  <p className="text-xs text-muted-foreground">Double ristretto, oat milk</p>
                                </div>
                                <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                                  ₹240
                                </span>
                              </div>
                              <div className="p-3.5 flex items-center justify-between">
                                <div>
                                  <p className="text-sm font-medium text-foreground">Truffle Sourdough Toast</p>
                                  <p className="text-xs text-muted-foreground">Poached eggs, chives</p>
                                </div>
                                <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                                  ₹320
                                </span>
                              </div>
                            </div>

                            <Button
                              size="sm"
                              variant="brand"
                              onClick={() => setActiveStep(3)}
                              className="w-full"
                            >
                              Send round to staff
                            </Button>
                          </motion.div>
                        )}

                        {activeStep === 3 && (
                          <motion.div
                            key="step-3"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE_CRAFT }}
                            className="space-y-4"
                          >
                            <div className="p-4 rounded-[10px] border border-border border-l-[3px] border-l-brand bg-background/60 space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-foreground">
                                  Spot 12 · Round 02
                                </span>
                                <span className="font-mono text-xs text-brand tabular-nums">
                                  Preparing · 02:14
                                </span>
                              </div>
                              <div className="space-y-1.5 text-sm text-foreground/90 font-mono">
                                <div className="flex justify-between">
                                  <span>1x Spanish Vanilla Latte</span>
                                  <span className="tabular-nums">₹240</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>1x Truffle Sourdough</span>
                                  <span className="tabular-nums">₹320</span>
                                </div>
                              </div>
                              <div className="pt-2 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                                <span>Audio chime played on tablet</span>
                                <span className="inline-flex items-center gap-1 text-foreground">
                                  <Printer className="w-3.5 h-3.5" strokeWidth={1.5} /> 80mm ticket
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {activeStep === 4 && (
                          <motion.div
                            key="step-4"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE_CRAFT }}
                            className="p-4 rounded-[10px] border border-border bg-background/60 space-y-3"
                          >
                            <div className="flex items-center justify-between text-xs border-b border-border pb-2.5">
                              <span className="font-medium text-foreground">Visit tab · Spot 12</span>
                              <span className="font-mono text-muted-foreground tabular-nums">
                                SF-2026-00101
                              </span>
                            </div>
                            <div className="space-y-1.5 text-xs font-mono tabular-nums">
                              <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal (2 rounds)</span>
                                <span>₹1,030.00</span>
                              </div>
                              <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                                <span>Special discount</span>
                                <span>-₹30.00</span>
                              </div>
                              <div className="flex justify-between text-muted-foreground">
                                <span>GST (5%)</span>
                                <span>₹50.00</span>
                              </div>
                              <div className="flex justify-between text-sm font-medium text-foreground pt-2 border-t border-border">
                                <span>Total due</span>
                                <span>₹1,050.00</span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between pt-1 text-xs">
                              <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
                                <Check className="w-3.5 h-3.5" strokeWidth={1.75} /> Paid via UPI
                              </span>
                              <span className="font-mono text-muted-foreground">PDF invoice ready</span>
                            </div>
                          </motion.div>
                        )}

                        {activeStep === 5 && (
                          <motion.div
                            key="step-5"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: EASE_CRAFT }}
                            className="space-y-3"
                          >
                            <div className="grid grid-cols-2 gap-3">
                              <div className="p-3.5 rounded-[10px] border border-border bg-background/60">
                                <span className="text-xs text-muted-foreground block">Settled today</span>
                                <span className="text-2xl font-medium font-mono tabular-nums text-foreground mt-1 block">
                                  ₹42,650
                                </span>
                                <span className="text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
                                  +14% vs last week
                                </span>
                              </div>
                              <div className="p-3.5 rounded-[10px] border border-border bg-background/60">
                                <span className="text-xs text-muted-foreground block">Next-month call</span>
                                <span className="text-2xl font-medium font-mono tabular-nums text-foreground mt-1 block">
                                  420 units
                                </span>
                                <span className="text-xs text-muted-foreground tabular-nums">
                                  Cold brew · +30% wknd
                                </span>
                              </div>
                            </div>

                            <div className="p-3 rounded-[10px] border border-border bg-background/60 space-y-2">
                              <div className="flex justify-between text-xs font-mono tabular-nums text-muted-foreground">
                                <span>UPI / Card ₹34,200</span>
                                <span>Cash ₹8,450</span>
                              </div>
                              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden flex">
                                <div className="bg-foreground h-full" style={{ width: "80%" }} />
                                <div className="bg-brand h-full" style={{ width: "20%" }} />
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Active Step Caption */}
                    <p className="text-xs text-muted-foreground border-t border-border pt-3.5">
                      {flowSteps[activeStep - 1].caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* DOMAIN-NEUTRAL INDUSTRY SECTION */}
        <section className="py-20 border-t border-border bg-card/50">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs text-muted-foreground">02 · Industry templates</p>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-[-0.025em] text-foreground">
                One workflow for any numbered spot
              </h2>
              <p className="text-base text-muted-foreground">
                Business type sets default labels, sample offerings, and tax templates without locking the core workflow
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {industries.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="p-6 rounded-2xl bg-card border border-border space-y-4 transition-colors duration-150 ease-craft hover:border-foreground/20"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-4 h-4 text-muted-foreground" strokeWidth={1.5} />
                      <span className="font-mono text-xs text-muted-foreground">{item.spotTerm}</span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-medium text-base text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="py-20 border-t border-border">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[20px] bg-foreground text-primary-foreground p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl sm:text-4xl font-normal tracking-[-0.025em]">
                  Set up spots and QR tents in five minutes
                </h2>
                <p className="text-sm sm:text-base text-primary-foreground/75">
                  Configure tax rules, print table or bay QRs, and test a live visit tab today
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
                <Link href="/book-demo">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-card text-foreground hover:bg-card/90"
                  >
                    Book a demo
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
                  >
                    Start free trial
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
