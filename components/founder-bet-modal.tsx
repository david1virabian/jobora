"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import type { Founder, FounderBet } from "@/lib/founders-data"

const X = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M18 6L6 18" />
    <path d="M6 6l12 12" />
  </svg>
)

const Wallet = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
  </svg>
)

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
)

interface FounderBetModalProps {
  isOpen: boolean
  onClose: () => void
  founder: Founder
  bet: FounderBet | null
  direction: "yes" | "no" | null
}

export function FounderBetModal({ isOpen, onClose, founder, bet, direction }: FounderBetModalProps) {
  const [betAmount, setBetAmount] = useState(10)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  if (!isOpen || !bet || !direction) return null

  const calculatePotentialReturn = () => {
    const odds = direction === "yes" ? bet.yesPct : bet.noPct
    const multiplier = 100 / odds
    return (betAmount * multiplier).toFixed(2)
  }

  const handlePlaceBet = () => {
    setIsProcessing(true)
    // Simulate bet placement
    setTimeout(() => {
      setIsProcessing(false)
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        onClose()
      }, 2000)
    }, 1500)
  }

  if (showSuccess) {
    return (
      <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
        <Card className="max-w-md w-full bg-card border-border animate-in fade-in zoom-in">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-2xl font-bold text-card-foreground mb-2">Bet Placed!</h3>
            <p className="text-muted-foreground">
              You bet ${betAmount} on <span className="font-semibold capitalize">{direction}</span> for {founder.name}
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="max-w-xl w-full max-h-[90vh] overflow-y-auto bg-card border-border">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-border">
                <AvatarImage src={founder.photoUrl || "/placeholder.svg"} alt={founder.name} />
                <AvatarFallback className="bg-muted text-sm font-bold">
                  {founder.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-bold text-lg text-card-foreground">{founder.name}</h3>
                <p className="text-sm text-muted-foreground">{founder.company}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Betting Question */}
          <div className="mb-6 p-4 bg-muted/30 rounded-lg border border-border">
            <h4 className="font-semibold text-card-foreground mb-2">{bet.question}</h4>
            <p className="text-sm text-muted-foreground">{bet.description}</p>
          </div>

          {/* Bet Direction */}
          <div className="mb-6">
            <div
              className={`p-4 rounded-lg border-2 ${
                direction === "yes"
                  ? "bg-success/10 border-success text-success"
                  : "bg-destructive/10 border-destructive text-destructive"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-lg capitalize">Betting on: {direction}</span>
                <span className="text-2xl font-bold">{direction === "yes" ? bet.yesPct : bet.noPct}%</span>
              </div>
            </div>
          </div>

          {/* Wallet Connection */}
          <div className="mb-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex items-center gap-2 mb-3">
              <Wallet className="w-5 h-5 text-primary" />
              <h4 className="font-semibold text-card-foreground">Connect Wallet to Place Bet</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Connect your wallet to place real forecasts and participate in the prediction market.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">MetaMask</Button>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Trust Wallet</Button>
            </div>
            <Button
              variant="outline"
              className="w-full mt-3 border-purple-500 text-purple-600 hover:bg-purple-50 bg-transparent"
            >
              WalletConnect
            </Button>
          </div>

          {/* Bet Amount */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-card-foreground mb-2 block">Forecast Amount</label>
            <div className="flex items-center gap-3 mb-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setBetAmount(Math.max(1, betAmount - 10))}
                className="h-12 w-12"
              >
                -
              </Button>
              <div className="flex-1 relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={betAmount}
                  onChange={(e) => setBetAmount(Math.max(1, Number.parseInt(e.target.value) || 1))}
                  className="text-center text-lg font-semibold h-12 pl-8"
                />
              </div>
              <Button variant="outline" size="icon" onClick={() => setBetAmount(betAmount + 10)} className="h-12 w-12">
                +
              </Button>
            </div>
            <div className="flex gap-2">
              {[10, 50, 100, 500].map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  size="sm"
                  onClick={() => setBetAmount(amount)}
                  className="flex-1 text-xs"
                >
                  ${amount}
                </Button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Range: $1 - $10K</p>
          </div>

          {/* Potential Return */}
          <div className="mb-6 p-4 bg-accent/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-card-foreground">Potential Return</span>
              <span className="text-2xl font-bold text-success">${calculatePotentialReturn()}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent" disabled={isProcessing}>
              Cancel
            </Button>
            <Button onClick={handlePlaceBet} className="flex-1" disabled={isProcessing}>
              {isProcessing ? "Processing..." : "Place Bet"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
