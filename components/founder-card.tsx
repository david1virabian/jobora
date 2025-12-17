"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Founder, FounderBet } from "@/lib/founders-data"
import { CircularProgress } from "./circular-progress"
import { FounderBetModal } from "./founder-bet-modal"
import { useRouter } from "next/navigation"

const Building = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M3 21h18" />
    <path d="M9 8h1" />
    <path d="M9 12h1" />
    <path d="M9 16h1" />
    <path d="M14 8h1" />
    <path d="M14 12h1" />
    <path d="M14 16h1" />
    <path d="M6 21V7" />
    <path d="M18 21V7" />
    <path d="M12 2L6 7h12l-6-5Z" />
  </svg>
)

const MapPin = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const Info = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
)

interface FounderCardProps {
  founder: Founder
}

export function FounderCard({ founder }: FounderCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [showBetModal, setShowBetModal] = useState(false)
  const [showLearnMore, setShowLearnMore] = useState(false)
  const [selectedBet, setSelectedBet] = useState<FounderBet | null>(null)
  const [betDirection, setBetDirection] = useState<"yes" | "no" | null>(null)
  const router = useRouter()

  const primaryBet = founder.bets[0]

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `$${(volume / 1000000).toFixed(1)}M`
    }
    if (volume >= 1000) {
      return `$${(volume / 1000).toFixed(0)}K`
    }
    return `$${volume.toLocaleString()}`
  }

  const handleYesClick = () => {
    setSelectedBet(primaryBet)
    setBetDirection("yes")
    setShowBetModal(true)
  }

  const handleNoClick = () => {
    setSelectedBet(primaryBet)
    setBetDirection("no")
    setShowBetModal(true)
  }

  const handleLearnMore = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowLearnMore(true)
  }

  const handleCardClick = () => {
    router.push(`/founders/${founder.id}`)
  }

  return (
    <>
      <Card
        className={cn(
          "cursor-pointer transition-all duration-200 hover:shadow-lg bg-card border-border rounded-2xl h-full flex flex-col",
          isHovered && "shadow-lg scale-[1.02]",
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleCardClick}
      >
        <CardContent className="p-4 flex flex-col h-full">
          {/* Founder Header */}
          <div className="flex items-start gap-3 mb-4">
            <Avatar className="w-16 h-16 border-2 border-border">
              <AvatarImage
                src={founder.photoUrl || "/placeholder.svg?height=64&width=64&query=founder"}
                alt={founder.name}
              />
              <AvatarFallback className="bg-muted text-lg font-bold">
                {founder.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-base text-card-foreground mb-1 leading-tight">{founder.name}</h3>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded overflow-hidden bg-white border border-border flex-shrink-0">
                  <img
                    src={founder.companyLogo || "/placeholder.svg?height=20&width=20&query=company"}
                    alt={founder.company}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs text-muted-foreground truncate">{founder.company}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="w-3 h-3" />
                <span>{founder.location}</span>
              </div>
            </div>
          </div>

          {/* Betting Question */}
          <div className="mb-3">
            <h4 className="text-sm font-semibold text-card-foreground leading-snug mb-2">{primaryBet.question}</h4>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge
                variant="outline"
                className="text-xs px-2 py-0.5 border-primary/30 text-primary bg-primary/5 capitalize"
              >
                {primaryBet.category}
              </Badge>
              <span className="text-xs text-muted-foreground">{primaryBet.totalBets} bets</span>
            </div>
          </div>

          {/* Yes/No Voting */}
          <div className="flex justify-center items-center gap-6 mb-4 py-2">
            <div
              className="cursor-pointer hover:scale-105 transition-transform"
              onClick={(e) => {
                e.stopPropagation()
                handleYesClick()
              }}
            >
              <CircularProgress percentage={primaryBet.yesPct} label="Yes" color="#22c55e" size={65} />
            </div>
            <div
              className="cursor-pointer hover:scale-105 transition-transform"
              onClick={(e) => {
                e.stopPropagation()
                handleNoClick()
              }}
            >
              <CircularProgress percentage={primaryBet.noPct} label="No" color="#ef4444" size={65} />
            </div>
          </div>

          {/* Learn More Link */}
          <Button
            variant="ghost"
            size="sm"
            className="w-full mb-3 text-xs text-primary hover:text-primary hover:bg-primary/10"
            onClick={(e) => {
              e.stopPropagation()
              handleLearnMore(e)
            }}
          >
            <Info className="w-4 h-4 mr-1" />
            Learn more about {founder.name.split(" ")[0]}
          </Button>

          {/* Footer Stats */}
          <div className="flex justify-between items-center text-xs text-muted-foreground pt-3 border-t border-border mt-auto">
            <div className="flex items-center gap-2">
              <span className="font-medium">{formatVolume(primaryBet.volume)} Vol.</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-mono">{primaryBet.daysLeft}d left</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Founder Details Modal */}
      {showLearnMore && (
        <div
          className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowLearnMore(false)}
        >
          <Card
            className="max-w-2xl w-full max-h-[80vh] overflow-y-auto bg-card border-border"
            onClick={(e) => e.stopPropagation()}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <Avatar className="w-20 h-20 border-2 border-border">
                  <AvatarImage src={founder.photoUrl || "/placeholder.svg"} alt={founder.name} />
                  <AvatarFallback className="bg-muted text-xl font-bold">
                    {founder.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-card-foreground mb-2">{founder.name}</h2>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-6 h-6 rounded overflow-hidden bg-white border border-border">
                      <img
                        src={founder.companyLogo || "/placeholder.svg"}
                        alt={founder.company}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {founder.title} at {founder.company}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {founder.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      Founded {founder.founded}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">About</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{founder.bio}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Current Status</h3>
                  <p className="text-sm text-muted-foreground">{founder.currentStatus}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">Upcoming Milestones</h3>
                  <ul className="space-y-2">
                    {founder.upcomingMilestones.map((milestone, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">•</span>
                        <span>{milestone}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">Sector</h3>
                  <div className="flex flex-wrap gap-2">
                    {founder.sector.map((sector, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {sector}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-border">
                <Button variant="outline" onClick={() => setShowLearnMore(false)}>
                  Close
                </Button>
                <Button
                  onClick={() => {
                    setShowLearnMore(false)
                    setSelectedBet(primaryBet)
                    setBetDirection("yes")
                    setShowBetModal(true)
                  }}
                >
                  Place Bet
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Betting Modal */}
      <FounderBetModal
        isOpen={showBetModal}
        onClose={() => {
          setShowBetModal(false)
          setSelectedBet(null)
          setBetDirection(null)
        }}
        founder={founder}
        bet={selectedBet}
        direction={betDirection}
      />
    </>
  )
}
