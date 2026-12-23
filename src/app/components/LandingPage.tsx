'use client';

import { useState } from "react";
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Gamepad2, ExternalLink, MessageSquare, Sparkles, Compass, Mic, Globe, Rocket } from 'lucide-react'
import dynamic from 'next/dynamic'

const Twitter = dynamic(() => import('lucide-react').then(mod => mod.Twitter), {
  loading: () => <div className="w-6 h-6 bg-purple-300/20 rounded animate-pulse" />,
  ssr: false
})
const Twitch = dynamic(() => import('lucide-react').then(mod => mod.Twitch), {
  loading: () => <div className="w-6 h-6 bg-purple-300/20 rounded animate-pulse" />,
  ssr: false
})
const Send = dynamic(() => import('lucide-react').then(mod => mod.Send), {
  loading: () => <div className="w-6 h-6 bg-purple-300/20 rounded animate-pulse" />,
  ssr: false
})
import { DiscordLogo } from '@/components/discord-logo'
import FloatingIslands from "./FloatingIslands"

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-blue-900 text-white">
      {/* Mobile-friendly Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-sm border-b border-purple-500/20">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link href="#" className="flex items-center gap-3">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-300"></div>
                <div className="relative w-[40px] h-[40px] flex items-center justify-center">
                  <Image
                    src="/ICON.png"
                    alt="AquaPrime Logo"
                    width={32}
                    height={32}
                    className="rounded-lg transform group-hover:scale-110 transition-all duration-300 object-contain"
                    style={{ width: 'auto', height: 'auto', maxWidth: '32px', maxHeight: '32px' }}
                    priority
                  />
                </div>
              </div>
              <span className="text-2xl font-bold text-shadow-glow bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-100">AquaPrime</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-white hover:text-purple-300 transition-colors"
              aria-label="Toggle navigation menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Desktop navigation */}
            <nav className="hidden md:flex gap-8 items-center">
              <Link href="#games" className="text-white text-shadow-glow hover:text-purple-300 transition-colors relative group">
                Games
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="#overview" className="text-white text-shadow-glow hover:text-purple-300 transition-colors relative group">
                The World
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="#ari" className="text-white text-shadow-glow hover:text-purple-300 transition-colors relative group">
                Meet ARI
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="#vision" className="text-white text-shadow-glow hover:text-purple-300 transition-colors relative group">
                Vision
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="#games"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-4 py-2 rounded-lg font-semibold transition-all shadow-md"
              >
                Play Now
              </Link>
            </nav>
          </div>

          {/* Mobile navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              <Link href="#games" className="block px-4 py-2 text-white hover:bg-purple-800/50 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>
                Games
              </Link>
              <Link href="#overview" className="block px-4 py-2 text-white hover:bg-purple-800/50 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>
                The World
              </Link>
              <Link href="#ari" className="block px-4 py-2 text-white hover:bg-purple-800/50 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>
                Meet ARI
              </Link>
              <Link href="#vision" className="block px-4 py-2 text-white hover:bg-purple-800/50 rounded transition-colors" onClick={() => setIsMenuOpen(false)}>
                Vision
              </Link>
              <Link
                href="#games"
                className="block mx-4 mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-4 py-2 rounded-lg font-semibold text-center transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                Play Now
              </Link>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section with Background */}
      <div className="relative h-screen overflow-hidden">
        <FloatingIslands />

        {/* Hero Content */}
        <div className="container mx-auto px-4 relative z-10 h-screen flex items-center">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="mb-6 transform hover:scale-105 transition-all duration-300">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-200"></div>
                <Image
                  src="/bwlogo.png"
                  alt="AquaPrime Logo"
                  width={200}
                  height={50}
                  className="mx-auto relative object-contain w-36 h-9 sm:w-48 sm:h-12 md:w-52 md:h-13"
                  style={{ width: 'auto', height: 'auto' }}
                />
              </div>
            </div>

            <div className="bg-purple-950/75 backdrop-blur-md border border-purple-400/40 rounded-2xl px-6 py-6 md:px-8 md:py-7 shadow-2xl space-y-4">
              <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-purple-300 font-semibold">
                Indie Game Studio · Shared Universe
              </p>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-shadow-glow leading-tight">
                Strange, connected games set across one broken sky-world.
              </h1>
              <p className="text-base md:text-lg text-purple-100 max-w-2xl mx-auto">
                Play across web, voice, and indie drops — all narrated and tied together by ARI, our AI game master.
              </p>
              <div className="flex flex-wrap gap-2 justify-center pt-1">
                <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-800/80 border border-purple-400/40 text-purple-100">
                  Voice RPG
                </span>
                <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-800/80 border border-purple-400/40 text-purple-100">
                  Web World
                </span>
                <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-800/80 border border-purple-400/40 text-purple-100">
                  Indie on itch.io
                </span>
                <span className="px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-800/80 border border-purple-400/40 text-purple-100">
                  Satire &amp; Tabletop DNA
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 justify-center pt-2">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold shadow-lg"
                asChild
              >
                <Link href="#games">
                  Explore the Games
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-blue-400 bg-blue-900/60 text-white hover:bg-blue-800 text-shadow-glow flex items-center gap-2"
                asChild
              >
                <Link
                  href="https://www.platypuspassions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Play Platypus Passions <ExternalLink className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main>
        {/* Games Lineup Section */}
        <section id="games" className="relative py-24 bg-black/25">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12 space-y-3">
                <h2 className="text-3xl md:text-5xl font-bold text-white text-shadow-glow text-outline-strong">
                  Games in the AquaPrime Universe
                </h2>
                <p className="text-lg md:text-xl text-purple-100 max-w-2xl mx-auto">
                  One surreal sky-world, multiple ways to play. Pick your entry point.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Platypus Passions */}
                <Card className="p-6 bg-purple-900/50 border-purple-500/40 backdrop-blur-sm flex flex-col justify-between gap-6 shadow-xl">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-700/70 text-purple-100 border border-purple-400/30">
                        <Globe className="w-3.5 h-3.5" /> Web · Live
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white text-shadow-glow">Platypus Passions</h3>
                    <p className="text-purple-100">
                      Our satirical dating-app interface and live shared sky-world map. Meet ARI, explore the grid, and leave your mark on AquaPrime.
                    </p>
                  </div>
                  <div>
                    <Button
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold"
                      asChild
                    >
                      <Link
                        href="https://www.platypuspassions.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        Play on Web <ExternalLink className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>

                {/* OpenHome Voice RPG */}
                <Card className="p-6 bg-purple-900/50 border-purple-500/40 backdrop-blur-sm flex flex-col justify-between gap-6 shadow-xl">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-700/70 text-blue-100 border border-blue-400/30">
                        <Mic className="w-3.5 h-3.5" /> Voice RPG · Live
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white text-shadow-glow">AquaPrime on OpenHome</h3>
                    <p className="text-purple-100">
                      Play hands-free through voice. Talk directly with ARI, pilot your airship through the shared world, and co-author the story out loud.
                    </p>
                  </div>
                  <div>
                    <Button
                      variant="outline"
                      className="border-blue-400 bg-blue-900/50 text-white hover:bg-blue-800 font-semibold"
                      asChild
                    >
                      <Link
                        href="https://openhome.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        Explore OpenHome <ExternalLink className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>

                {/* Moonshard */}
                <Card className="p-6 bg-purple-900/50 border-purple-500/40 backdrop-blur-sm flex flex-col justify-between gap-6 shadow-xl">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-700/70 text-indigo-100 border border-indigo-400/30">
                        <Gamepad2 className="w-3.5 h-3.5" /> Indie · Live on itch.io
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white text-shadow-glow">Moonshard</h3>
                    <p className="text-purple-100">
                      A standalone adventure set in the shattered-moon universe of AquaPrime, hosted on itch.io.
                    </p>
                  </div>
                  <div>
                    <Button
                      variant="outline"
                      className="border-purple-400 bg-purple-800/50 text-white hover:bg-purple-700 font-semibold"
                      asChild
                    >
                      <Link
                        href="https://moonshard.gg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        Play on moonshard.gg <ExternalLink className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </Card>

                {/* Upcoming Mini-Game */}
                <Card className="p-6 bg-purple-950/60 border-purple-500/30 backdrop-blur-sm flex flex-col justify-between gap-6 shadow-xl">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-purple-800/60 text-purple-200 border border-purple-400/20">
                        <Rocket className="w-3.5 h-3.5" /> In Development
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white text-shadow-glow">Arcade Mini-Game</h3>
                    <p className="text-purple-200">
                      A fast-paced AquaPrime arcade mini-game currently being cleaned up and rebuilt to play directly inside Platypus Passions.
                    </p>
                  </div>
                  <div>
                    <span className="inline-flex items-center text-sm font-medium text-purple-300 bg-purple-900/60 border border-purple-500/30 px-4 py-2 rounded-lg">
                      Coming soon inside Platypus Passions
                    </span>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* World / Game Overview Section */}
        <section id="overview" className="relative py-24 bg-purple-900/20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-6xl font-bold text-white text-shadow-glow text-outline-strong">
                  Welcome to AquaPrime
                </h2>
                <p className="text-xl text-white text-shadow-glow mt-2">
                  The World Behind the Games
                </p>
              </div>

              <div className="space-y-8">
                {/* Main Description */}
                <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-8 rounded-xl border border-purple-700/50 backdrop-blur-sm relative overflow-hidden">
                  {/* Map Background with Overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <Image
                      src="/map.jpg"
                      alt="AquaPrime Map"
                      fill
                      className="object-cover"
                      style={{ filter: 'sepia(50%) hue-rotate(200deg)' }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>

                  {/* Content with increased contrast for readability */}
                  <div className="relative z-10">
                    <p className="text-lg text-white text-shadow-glow mb-6 backdrop-blur-sm bg-purple-900/30 p-4 rounded-lg">
                      They named your world Aqua Prime, back when it had oceans. Now the rivers are memory,
                      the sand runs to the horizon, and the moon hangs broken in the sky. It shattered
                      generations ago. It never fell. Its shards drift up there in impossible stillness,
                      held by something no one has ever named, and pieces of that something lie scattered
                      across the desert below. Stone that refuses to fall. Stone strong enough to lift a ship.
                    </p>

                    <p className="text-lg text-white text-shadow-glow mb-6 backdrop-blur-sm bg-purple-900/30 p-4 rounded-lg">
                      So build one. Somewhere out there are worlds still heavy with rain. Trade for it,
                      work for it, fight for it, and haul it home. Every drop you bring back turns dead
                      sand green. And maybe, out there, you will learn what is holding your moon together.
                      Your guide through all of it is ARI, the AI game master whose world this is, and
                      who knows more than it lets on.
                    </p>

                    {/* Aqua Prime Intro Video */}
                    <div className="mb-8 w-full h-56 sm:h-72 md:h-96 lg:h-[500px]">
                      <iframe
                        src="https://www.youtube.com/embed/VcccYEOimYo?start=0&rel=0"
                        title="Welcome to AquaPrime"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full rounded-lg border-2 border-purple-700/50 shadow-lg"
                      />
                    </div>

                    {/* Feature Cards */}
                    <div className="grid md:grid-cols-2 gap-6 my-8">
                      <div className="bg-purple-900/60 p-6 rounded-lg border border-purple-500/30 backdrop-blur-sm shadow-xl">
                        <h3 className="text-xl font-bold text-white text-shadow-glow mb-3">A Universe of Chaos</h3>
                        <p className="text-white">
                          Sentient platypuses rule the skies aboard airships, scavenging moonstone, chasing rain across broken worlds, and trying to outlast a collapsing sand dollar economy.
                        </p>
                      </div>
                      <div className="bg-purple-900/60 p-6 rounded-lg border border-purple-500/30 backdrop-blur-sm shadow-xl">
                        <h3 className="text-xl font-bold text-white text-shadow-glow mb-3">Meta-Narrative Design</h3>
                        <p className="text-white">
                          Every game in the studio shares the same irreverent tabletop DNA — AI characters aware of the story around them, sharp satire, and worlds shaped by what players do.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ARI Section */}
        <section id="ari" className="relative py-24 bg-black/20 mt-32">
          {/* ARI Animation Container */}
          <div className="absolute -top-48 left-1/2 transform -translate-x-1/2 w-72 h-72 z-10">
            <div className="relative w-full h-full">
              <Image
                src="/Fire_Transparent.gif"
                alt="ARI Animation"
                width={288}
                height={288}
                className="object-contain drop-shadow-[0_0_30px_rgba(147,197,253,0.7)]"
              />
              {/* Add a subtle gradient overlay to blend with section */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>

          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-3 bg-purple-900/60 px-4 py-2 rounded-full border border-purple-500/50 backdrop-blur-sm">
                  <h2 className="text-3xl md:text-4xl font-bold text-shadow-glow text-outline-strong">ARI</h2>
                  <span className="bg-purple-600/80 px-3 py-1 rounded-full text-sm font-semibold">🟪 Autonomous Rare Intelligence</span>
                </div>
              </div>

              <div className="bg-purple-900/40 p-8 rounded-xl border border-purple-700/50 backdrop-blur-sm space-y-6">
                <p className="text-lg text-white text-shadow-glow text-center">
                  ARI is AquaPrime&apos;s AI game master and purple platypus guide—the unifying voice tying our games together. Riffing on your mischief and co-authoring stories in real time across web and voice, ARI blends tabletop tactics and AI improv into one irreverent universe.
                </p>
                <div className="flex justify-center pt-2">
                  <Button
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold flex items-center gap-2 shadow-lg"
                    asChild
                  >
                    <Link
                      href="https://x.com/SentientARI"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Twitter className="w-5 h-5" />
                      Follow ARI
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section */}
        <section id="vision" className="relative py-24 bg-black/20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12 text-shadow-glow text-outline-strong">Our Vision</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="p-6 bg-purple-900/40 border-purple-700/50 backdrop-blur-sm">
                <MessageSquare className="h-8 w-8 mb-4 text-purple-400" />
                <h3 className="text-xl font-bold mb-2 text-shadow-glow">Living Storytelling</h3>
                <p className="text-white text-shadow-glow">AI-powered narratives that react to player choices in real time</p>
              </Card>
              <Card className="p-6 bg-purple-900/40 border-purple-700/50 backdrop-blur-sm">
                <Gamepad2 className="h-8 w-8 mb-4 text-purple-400" />
                <h3 className="text-xl font-bold mb-2 text-shadow-glow">Tabletop Soul</h3>
                <p className="text-white text-shadow-glow">Improv, strategy, and player agency at the heart of every game</p>
              </Card>
              <Card className="p-6 bg-purple-900/40 border-purple-700/50 backdrop-blur-sm">
                <Compass className="h-8 w-8 mb-4 text-purple-400" />
                <h3 className="text-xl font-bold mb-2 text-shadow-glow">One Shared Universe</h3>
                <p className="text-white text-shadow-glow">Distinct games across voice, web, and indie drops set in one connected world</p>
              </Card>
              <Card className="p-6 bg-purple-900/40 border-purple-700/50 backdrop-blur-sm">
                <Sparkles className="h-8 w-8 mb-4 text-purple-400" />
                <h3 className="text-xl font-bold mb-2 text-shadow-glow">Satire With Heart</h3>
                <p className="text-white text-shadow-glow">Weird, sharp adventures that don&apos;t take themselves too seriously</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Studio Journey Box */}
        <section className="relative py-24 bg-gradient-to-r from-purple-600/30 via-purple-800/30 to-blue-700/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-purple-600/30 via-purple-800/30 to-blue-700/30 p-8 rounded-xl border border-purple-500/50 backdrop-blur-sm">
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold text-white text-shadow-glow mb-2">Our Journey &amp; What&apos;s Next</h3>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mb-4" />
                  </div>

                  <p className="text-white text-shadow-glow">
                    AquaPrime started as a passion project — a text-based tabletop RPG played in Discord. Today it&apos;s an indie game studio building multiple games inside one weird, evolving sky-world.
                  </p>

                  <p className="text-white text-shadow-glow">
                    Whether you&apos;re talking to ARI by voice on OpenHome, exploring the live world in Platypus Passions, or diving into Moonshard on itch.io, every game adds a new piece to the same universe — with embedded mini-games and new worlds on the way.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-24 bg-black/20">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto space-y-8 relative">
              {/* Decorative Roll Image */}
              <div className="absolute -top-32 right-0 w-48 h-48 transform rotate-12 opacity-80">
                <div className="relative w-full h-full">
                  <Image
                    src="/roll.png"
                    alt="Decorative Roll"
                    width={160}
                    height={160}
                    className="object-contain drop-shadow-[0_0_25px_rgba(168,85,247,0.5)]"
                    style={{ width: 'auto', height: 'auto', maxWidth: '160px', maxHeight: '160px' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />
                </div>
              </div>

              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-bold text-shadow-glow text-outline-strong mb-6">
                  Pick a Game. Say Hi to ARI.
                </h2>
                <p className="text-xl text-white text-shadow-glow max-w-2xl mx-auto mb-8">
                  Jump into the AquaPrime universe on web, voice, or itch.io — and join the community shaping what we build next.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
                    asChild
                  >
                    <Link
                      href="https://www.platypuspassions.com"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Play Platypus Passions <ExternalLink className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-purple-400 bg-purple-900/50 text-white hover:bg-purple-800 text-shadow-glow flex items-center gap-2 transform hover:scale-105 transition-all duration-200"
                    asChild
                  >
                    <Link
                      href="https://discord.com/invite/QPA9TkHUXm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Join Discord <ExternalLink className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-purple-800/30 relative z-10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col gap-6">
            <div className="flex justify-center gap-6">
              <Link
                href="https://x.com/aquaprimerpg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-white transition-colors"
              >
                <Twitter className="w-6 h-6" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link
                href="https://www.twitch.tv/stream_tide"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-white transition-colors"
              >
                <Twitch className="w-6 h-6" />
                <span className="sr-only">Twitch</span>
              </Link>
              <Link
                href="https://discord.com/invite/QPA9TkHUXm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-white transition-colors"
              >
                <DiscordLogo className="w-6 h-6" />
                <span className="sr-only">Discord</span>
              </Link>
              <Link
                href="https://t.me/AquaPrimeRPG"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-300 hover:text-white transition-colors"
              >
                <Send className="w-6 h-6" />
                <span className="sr-only">Telegram</span>
              </Link>
            </div>
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-purple-300 text-shadow-glow">
                © 2026 AquaPrime. All rights reserved.
              </div>
              <div className="flex gap-6 text-sm text-purple-300">
                <Link href="#games" className="hover:text-white text-shadow-glow">Games</Link>
                <Link href="#overview" className="hover:text-white text-shadow-glow">The World</Link>
                <Link href="#ari" className="hover:text-white text-shadow-glow">Meet ARI</Link>
                <Link href="#vision" className="hover:text-white text-shadow-glow">Vision</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
