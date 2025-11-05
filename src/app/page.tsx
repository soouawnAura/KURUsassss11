"use client";

import Link from "next/link";
import { useState } from "react";

export default function SwapPage() {
  const [showWelcome, setShowWelcome] = useState(false);

  return (
    <div className="min-h-screen w-screen overflow-auto bg-background text-foreground">
      {/* Header */}
      <header className="z-10 grid w-full grid-cols-12 items-center justify-between p-3">
        <div className="col-span-6 flex items-center gap-4 lg:col-span-4">
          {/* Logo */}
          <Link href="/" className="hidden lg:block">
            <img
              src="https://ext.same-assets.com/179707370/336390369.svg"
              alt="Kuru"
              className="h-8"
            />
          </Link>

          {/* Lite/Pro Tabs */}
          <div className="hidden lg:block">
            <div className="inline-flex items-center justify-center rounded-full border border-border bg-card p-1">
              <Link href="/">
                <button className="rounded-full border border-[hsl(var(--brand))] bg-[hsl(var(--brand))] px-4 py-0.5 text-sm font-medium text-[hsl(var(--brand-foreground))]">
                  Lite
                </button>
              </Link>
              <Link href="/discover">
                <button className="rounded-full border border-transparent bg-transparent px-4 py-0.5 text-sm font-medium text-foreground hover:text-[hsl(var(--brand))]">
                  Pro
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Center Navigation */}
        <div className="invisible hidden items-center justify-center lg:visible lg:col-span-4 lg:flex">
          <nav className="flex items-center space-x-1 text-sm">
            <Link href="/" className="cursor-pointer rounded-md px-4 py-2 text-[hsl(var(--brand))] hover:text-[hsl(var(--brand))]">
              Swap
            </Link>
            <button className="cursor-pointer rounded-md px-4 py-2 text-muted-foreground hover:text-[hsl(var(--brand))]">
              More
            </button>
          </nav>
        </div>

        {/* Connect Wallet */}
        <div className="col-span-6 flex items-center justify-end lg:col-span-4">
          <button
            onClick={() => setShowWelcome(true)}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground shadow-sm hover:bg-white/10"
          >
            Connect wallet
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex justify-center py-4">
        <div className="z-10 mx-4 mt-6 w-[448px] space-y-4">
          {/* Settings Icons */}
          <div className="flex items-center justify-end gap-2">
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-accent">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                <path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-input hover:bg-accent">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-muted-foreground">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </button>
          </div>

          {/* Swap Cards */}
          <div className="relative space-y-3">
            {/* You Pay Card */}
            <div className="flex h-fit flex-col gap-5 rounded-3xl bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-muted-foreground">You pay</div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex h-9 items-center gap-2 rounded-full bg-secondary p-1.5 pr-2 text-sm font-medium shadow-sm hover:bg-white/10">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5763c7]">
                    <span className="text-xs text-white">M</span>
                  </div>
                  <span className="max-w-32 truncate">MON</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className="flex-1 text-right">
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    className="w-full border-none bg-transparent py-0 pr-0 text-right text-3xl font-medium text-foreground outline-none placeholder:text-muted-foreground focus:outline-none"
                  />
                  <div className="text-sm text-muted-foreground">$0</div>
                </div>
              </div>
            </div>

            {/* Swap Arrow */}
            <div className="relative flex justify-center">
              <div className="absolute -top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-background">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-muted-foreground">
                  <path d="M7 10l5 5 5-5M7 14l5-5 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>

            {/* You Receive Card */}
            <div className="flex h-fit flex-col gap-5 rounded-3xl bg-card p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium text-muted-foreground">You receive</div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex h-9 items-center gap-2 rounded-full bg-secondary p-1.5 pr-2 text-sm font-medium shadow-sm hover:bg-white/10">
                  <img
                    src="https://ext.same-assets.com/179707370/3449302612.png"
                    alt="USDC"
                    className="h-6 w-6 rounded-full border border-white/10"
                  />
                  <span className="max-w-32 truncate">USDC</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className="flex-1 text-right">
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    disabled
                    className="w-full cursor-default border-none bg-transparent py-0 pr-0 text-right text-3xl font-medium text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-100"
                  />
                  <div className="text-sm text-muted-foreground">$0</div>
                </div>
              </div>
            </div>
          </div>

          {/* Connect Wallet Button */}
          <button
            onClick={() => setShowWelcome(true)}
            className="h-[54px] w-full rounded-full bg-[hsl(var(--brand))] px-9 py-2 text-base font-semibold text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70"
          >
            Connect wallet
          </button>
        </div>
      </main>

      {/* Welcome Modal */}
      {showWelcome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-auto grid w-full max-w-[30rem] rounded-2xl bg-card p-6 shadow-lg">
            <div className="-mx-6 mb-5 flex flex-col space-y-1.5 border-b border-dashed border-border px-6 pb-5">
              <h2 className="flex items-center justify-between text-3xl font-semibold">
                <div className="flex flex-col">
                  <span>Welcome to</span>
                  <span className="text-[hsl(var(--brand))]">Kuru Exchange</span>
                </div>
                <button onClick={() => setShowWelcome(false)} className="rounded-full text-muted-foreground hover:text-foreground">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
              </h2>
            </div>
            <div className="space-y-8">
              <div>We're excited that you've decided to make Kuru Exchange your home for trading.</div>
              <div>In the next few steps, you'll be creating a trading specific wallet, supported by Privy.io.</div>
              <div>We want you to have the most optimal trading experience; we hope you feel the same.</div>
              <div className="flex flex-col gap-4">
                <button className="h-9 w-full rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70">
                  Create Wallet
                </button>
                <button
                  onClick={() => setShowWelcome(false)}
                  className="h-9 w-full rounded-full bg-[hsl(var(--brand))] px-4 py-2 text-sm font-medium text-[hsl(var(--brand-foreground))] shadow-lg hover:bg-[hsl(var(--brand))]/70"
                >
                  I'll look around first
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
