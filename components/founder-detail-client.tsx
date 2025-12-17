"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Header } from "@/components/header"
import { CircularProgress } from "@/components/circular-progress"
import { FounderBetModal } from "@/components/founder-bet-modal"
import { cn } from "@/lib/utils"
import type { Founder, FounderBet } from "@/lib/founders-data"

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
)

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"
    />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const Twitter = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const Linkedin = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
)

const TrendingDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
)

const DollarSign = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <line x1="12" y1="1" x2="12" y2="23" />
    <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
  </svg>
)

const Target = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
)

const Award = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="8" r="7" />
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
  </svg>
)

const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)

interface FounderDetailClientProps {
  founder: Founder
}

export function FounderDetailClient({ founder }: FounderDetailClientProps) {
  const [showBetModal, setShowBetModal] = useState(false)
  const [selectedBet, setSelectedBet] = useState<FounderBet | null>(null)
  const [betDirection, setBetDirection] = useState<"yes" | "no" | null>(null)

  const primaryBet = founder.bets[0]

  const handleBetClick = (bet: FounderBet, type: "yes" | "no") => {
    setSelectedBet(bet)
    setBetDirection(type)
    setShowBetModal(true)
  }

  const handleCloseBetModal = () => {
    setShowBetModal(false)
    setBetDirection(null)
    setSelectedBet(null)
  }

  const recentActivities = [
    {
      type: "announcement",
      title: `${founder.company} raises $100M Series C`,
      description: `Led by Sequoia Capital at $1.2B valuation`,
      date: "2 days ago",
      icon: DollarSign,
    },
    {
      type: "product",
      title: "Major Product Launch",
      description: `${founder.company} launches groundbreaking new features`,
      date: "1 week ago",
      icon: Target,
    },
    {
      type: "recognition",
      title: "Industry Recognition",
      description: "Featured in Forbes 30 Under 30",
      date: "2 weeks ago",
      icon: Award,
    },
  ]

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "fundraising":
        return DollarSign
      case "valuation":
        return TrendingUp
      case "product":
        return Target
      case "acquisition":
        return Award
      case "milestone":
        return CalendarIcon
      default:
        return Target
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "fundraising":
        return "green"
      case "valuation":
        return "blue"
      case "product":
        return "purple"
      case "acquisition":
        return "orange"
      case "milestone":
        return "yellow"
      default:
        return "gray"
    }
  }

  return (
    <>
      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <main className="flex-1">
          <div className="bg-card border-b">
            <div className="container max-w-7xl mx-auto px-6 py-6">
              <div className="mb-6">
                <Link
                  href="/founders"
                  className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Founders
                </Link>
              </div>

              {primaryBet && (
                <div className="mb-6">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground text-balance leading-tight mb-6">
                    {primaryBet.question}
                  </h2>

                  <div className="flex items-center justify-center gap-8 mb-6">
                    <CircularProgress
                      percentage={primaryBet.yesPct}
                      label="Yes"
                      size={80}
                      strokeWidth={6}
                      color="rgb(34, 197, 94)"
                    />
                    <CircularProgress
                      percentage={primaryBet.noPct}
                      label="No"
                      size={80}
                      strokeWidth={6}
                      color="rgb(239, 68, 68)"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                <div className="w-20 h-20 lg:w-20 lg:h-20 rounded-full bg-white border border-border flex items-center justify-center overflow-hidden shadow-sm flex-shrink-0">
                  <img
                    src={founder.photoUrl || "/placeholder.svg?height=80&width=80&query=founder"}
                    alt={founder.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-foreground text-balance">{founder.name}</h1>
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <img
                      src={founder.companyLogo || "/placeholder.svg?height=24&width=24"}
                      alt={founder.company}
                      className="w-6 h-6 rounded"
                    />
                    <p className="text-muted-foreground text-base sm:text-lg">
                      {founder.title} at {founder.company}
                    </p>
                  </div>
                  <p className="text-muted-foreground text-base sm:text-lg mb-4 leading-relaxed text-pretty">
                    {founder.bio}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-4 py-4 border-t border-b border-border">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-muted-foreground font-medium text-sm sm:text-base">Heat Score</span>
                      <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                      <div className="w-6 h-6 rounded-full border-2 border-pink-500 flex items-center justify-center">
                        <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                      </div>
                      <span className="text-xl sm:text-2xl font-bold text-foreground">{founder.heatScore}</span>
                      <div className="flex items-center gap-1 text-green-600">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-sm font-medium">5 pts</span>
                      </div>
                      <span className="text-sm text-muted-foreground">in past quarter</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{founder.location}</span>
                    </div>
                    <div className="flex items-center gap-1">Founded {founder.founded}</div>
                    {founder.twitterUrl && (
                      <a
                        href={founder.twitterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-primary"
                      >
                        <Twitter className="w-4 h-4" />
                        Twitter
                      </a>
                    )}
                    {founder.linkedinUrl && (
                      <a
                        href={founder.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-primary"
                      >
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
              <div className="flex-1 space-y-6 sm:space-y-8">
                <div className="bg-card rounded-lg border border-border p-4 sm:p-6">
                  <div className="mb-4 sm:mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-foreground">Overview</h2>
                  </div>

                  <div className="space-y-6 sm:space-y-8">
                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">About</h2>
                      <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">{founder.bio}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div>
                          <h3 className="font-medium text-foreground mb-2">Company</h3>
                          <div className="text-muted-foreground text-sm sm:text-base">{founder.company}</div>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground mb-2">Title</h3>
                          <div className="text-muted-foreground text-sm sm:text-base">{founder.title}</div>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground mb-2">Founded</h3>
                          <div className="text-muted-foreground text-sm sm:text-base">{founder.founded}</div>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground mb-2">Location</h3>
                          <div className="text-muted-foreground text-sm sm:text-base">{founder.location}</div>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground mb-2">Sectors</h3>
                          <div className="space-y-1">
                            {founder.sector.map((sector, index) => (
                              <div key={index} className="text-muted-foreground text-sm sm:text-base">
                                {sector}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground mb-2">Current Status</h3>
                          <div className="text-muted-foreground text-sm sm:text-base">{founder.currentStatus}</div>
                        </div>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">
                        Upcoming Milestones
                      </h2>
                      <div className="space-y-3 sm:space-y-4">
                        {founder.upcomingMilestones.map((milestone, index) => (
                          <div
                            key={index}
                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-muted/50 rounded-lg gap-2 sm:gap-4"
                          >
                            <div className="flex-1">
                              <div className="text-sm text-muted-foreground">{milestone}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold text-foreground mb-3 sm:mb-4">
                        Recent Activities
                      </h2>
                      <div className="space-y-3 sm:space-y-4">
                        {recentActivities.map((activity, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 bg-muted/50 rounded-lg"
                          >
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                              <activity.icon className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground text-sm sm:text-base leading-tight mb-2 text-balance">
                                {activity.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-muted-foreground mb-2 leading-relaxed text-pretty">
                                {activity.description}
                              </p>
                              <div className="text-xs sm:text-sm text-muted-foreground">{activity.date}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-96 space-y-6">
                <div className="bg-card rounded-lg border border-border p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">
                    Active Prediction Markets
                  </h3>
                  <div className="space-y-4 sm:space-y-6">
                    {founder.bets.map((bet) => {
                      const CategoryIcon = getCategoryIcon(bet.category)
                      const colorName = getCategoryColor(bet.category)
                      return (
                        <div
                          key={bet.id}
                          className="border border-border rounded-xl p-4 sm:p-5 hover:shadow-md transition-all duration-200 bg-background/50"
                        >
                          <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                            <div
                              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                                colorName === "green"
                                  ? "bg-green-100"
                                  : colorName === "blue"
                                    ? "bg-blue-100"
                                    : colorName === "purple"
                                      ? "bg-purple-100"
                                      : colorName === "orange"
                                        ? "bg-orange-100"
                                        : colorName === "yellow"
                                          ? "bg-yellow-100"
                                          : "bg-background"
                              }`}
                            >
                              <CategoryIcon
                                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                                  colorName === "green"
                                    ? "text-green-600"
                                    : colorName === "blue"
                                      ? "text-blue-600"
                                      : colorName === "purple"
                                        ? "text-purple-600"
                                        : colorName === "orange"
                                          ? "text-orange-600"
                                          : colorName === "yellow"
                                            ? "text-yellow-600"
                                            : "text-muted-foreground"
                                }`}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-2">
                                <span
                                  className={`text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full font-medium w-fit capitalize ${
                                    colorName === "green"
                                      ? "bg-green-50 text-green-700"
                                      : colorName === "blue"
                                        ? "bg-blue-50 text-blue-700"
                                        : colorName === "purple"
                                          ? "bg-purple-50 text-purple-700"
                                          : colorName === "orange"
                                            ? "bg-orange-50 text-orange-700"
                                            : colorName === "yellow"
                                              ? "bg-yellow-50 text-yellow-700"
                                              : "bg-background text-foreground"
                                  }`}
                                >
                                  {bet.category}
                                </span>
                              </div>
                              <h4 className="font-semibold text-foreground text-sm sm:text-base leading-tight mb-2 sm:mb-3 text-balance">
                                {bet.question}
                              </h4>
                              <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed text-pretty">
                                {bet.description}
                              </p>

                              <div className="flex items-center justify-between mb-2 sm:mb-3">
                                <div className="flex gap-3 sm:gap-4">
                                  <div className="text-xs sm:text-sm">
                                    <span className="font-bold" style={{ color: "var(--yes-soft)" }}>
                                      {bet.yesPct}%
                                    </span>
                                  </div>
                                  <div className="text-xs sm:text-sm">
                                    <span className="font-bold" style={{ color: "var(--no-soft)" }}>
                                      {bet.noPct}%
                                    </span>
                                  </div>
                                </div>
                                <div className="text-xs sm:text-sm text-muted-foreground font-medium">
                                  Vol: ${(bet.volume / 1000000).toFixed(1)}M
                                </div>
                              </div>

                              <div className="w-full bg-muted-foreground rounded-full h-2 mb-2 sm:mb-3 flex">
                                <div
                                  className="h-full rounded-l-full transition-all duration-300"
                                  style={{
                                    width: `${bet.yesPct}%`,
                                    backgroundColor: "var(--yes-soft)",
                                  }}
                                />
                                <div
                                  className="h-full rounded-r-full transition-all duration-300"
                                  style={{
                                    width: `${bet.noPct}%`,
                                    backgroundColor: "var(--no-soft)",
                                  }}
                                />
                              </div>

                              <div className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                                Ends: {bet.resolutionDate}
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 sm:gap-3">
                            <Button
                              onClick={() => handleBetClick(bet, "yes")}
                              size="sm"
                              className={cn(
                                "flex-1 rounded-xl py-2 sm:py-2.5 font-medium text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2",
                                "bg-success/10 hover:bg-success/20 text-success border border-success/20 hover:border-success/30",
                              )}
                            >
                              <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                            <Button
                              onClick={() => handleBetClick(bet, "no")}
                              size="sm"
                              className={cn(
                                "flex-1 rounded-xl py-2 sm:py-2.5 font-medium text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-1 sm:gap-2",
                                "bg-destructive/10 hover:bg-destructive/20 text-destructive border border-destructive/20 hover:border-destructive/30",
                              )}
                            >
                              <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />
                            </Button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                  <Button
                    variant="link"
                    className="text-primary p-0 h-auto mt-4 sm:mt-6 w-full font-medium text-sm sm:text-base"
                    asChild
                  >
                    <Link href="/founders">View All Founders</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {selectedBet && (
        <FounderBetModal
          founder={founder}
          bet={selectedBet}
          initialDirection={betDirection || "yes"}
          onClose={handleCloseBetModal}
        />
      )}
    </>
  )
}
