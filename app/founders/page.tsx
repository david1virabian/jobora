"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { mockFounders } from "@/lib/founders-data"
import { FounderCard } from "@/components/founder-card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const Shuffle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 3h5v5" />
    <path d="M8 3H5C3.895 3 3 3.895 3 5v3" />
    <path d="M21 3l-7 7" />
    <path d="M21 16v5h-5" />
    <path d="M16 21H5c-1.105 0-2-.895-2-2v-3" />
    <path d="M21 21l-7-7" />
  </svg>
)

const Search = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
)

export default function FoundersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"heat" | "volume" | "new">("heat")

  const filteredFounders = useMemo(() => {
    let founders = [...mockFounders]

    // Apply search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase()
      founders = founders.filter((founder) => {
        const matchesName = founder.name.toLowerCase().includes(searchLower)
        const matchesCompany = founder.company.toLowerCase().includes(searchLower)
        const matchesSector = founder.sector.some((s) => s.toLowerCase().includes(searchLower))
        return matchesName || matchesCompany || matchesSector
      })
    }

    // Apply category filter
    if (categoryFilter !== "all") {
      founders = founders.filter((founder) => founder.bets.some((bet) => bet.category === categoryFilter))
    }

    // Apply sorting
    if (sortBy === "heat") {
      founders.sort((a, b) => b.heatScore - a.heatScore)
    } else if (sortBy === "volume") {
      founders.sort((a, b) => {
        const aVolume = a.bets.reduce((sum, bet) => sum + bet.volume, 0)
        const bVolume = b.bets.reduce((sum, bet) => sum + bet.volume, 0)
        return bVolume - aVolume
      })
    } else if (sortBy === "new") {
      founders.sort((a, b) => b.founded - a.founded)
    }

    return founders
  }, [searchQuery, categoryFilter, sortBy])

  const handleRandomBet = () => {
    const randomFounder = filteredFounders[Math.floor(Math.random() * filteredFounders.length)]
    if (randomFounder) {
      // Scroll to the founder's card
      const element = document.getElementById(`founder-${randomFounder.id}`)
      element?.scrollIntoView({ behavior: "smooth", block: "center" })
      // Add a highlight effect
      element?.classList.add("ring-2", "ring-primary", "ring-offset-2")
      setTimeout(() => {
        element?.classList.remove("ring-2", "ring-primary", "ring-offset-2")
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-primary rounded-full p-2 shadow-sm">
                <svg className="h-8 w-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <h1 className="text-5xl font-bold text-foreground text-balance">Bet on Founders</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty mb-8">
              Predict the success of visionary founders leading the AI revolution. Will they IPO, hit revenue
              milestones, or launch groundbreaking products?
            </p>

            {/* Search and Filters */}
            <div className="max-w-4xl mx-auto space-y-4">
              <div className="flex gap-3 flex-col sm:flex-row">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search founders, companies, or sectors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-14 pl-12 pr-4 text-base bg-input border border-border rounded-2xl focus:border-primary focus:ring-2 focus:ring-ring transition-all shadow-sm"
                  />
                </div>
                <Button
                  onClick={handleRandomBet}
                  className="h-14 px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all hover:scale-105"
                >
                  <Shuffle className="h-5 w-5 mr-2" />
                  Random Bet
                </Button>
              </div>

              <div className="flex gap-3 flex-col sm:flex-row">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-[200px] h-12 bg-input border-border rounded-xl">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="fundraising">Fundraising</SelectItem>
                    <SelectItem value="valuation">Valuation</SelectItem>
                    <SelectItem value="product">Product</SelectItem>
                    <SelectItem value="acquisition">Acquisition</SelectItem>
                    <SelectItem value="milestone">Milestone</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={(value) => setSortBy(value as "heat" | "volume" | "new")}>
                  <SelectTrigger className="w-full sm:w-[200px] h-12 bg-input border-border rounded-xl">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="heat">Hottest</SelectItem>
                    <SelectItem value="volume">Highest Volume</SelectItem>
                    <SelectItem value="new">Newest Founders</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground text-center">
              {filteredFounders.length} founder{filteredFounders.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* Founder Cards Grid */}
          <div className="space-y-8">
            {filteredFounders.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredFounders.map((founder) => (
                  <div key={founder.id} id={`founder-${founder.id}`} className="transition-all duration-300">
                    <FounderCard founder={founder} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">
                  No founders match your current search criteria. Try adjusting your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
