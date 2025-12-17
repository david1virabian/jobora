"use client"

import { useState, useCallback } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { CircularProgress } from "@/components/circular-progress"
import { cn } from "@/lib/utils"

const ArrowLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
)

const Wallet = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
  </svg>
)

const Users = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)

const Clock = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)

interface Market {
  id: string
  question: string
  description: string
  company: string
  companyLogo: string
  category: string
  yesPct: number
  noPct: number
  totalVolume: number
  totalBets: number
  daysLeft: number
  createdAt: string
  expiresAt: string
  creator: string
  rules: string[]
  recentActivity: Array<{
    type: "bet" | "comment"
    user: string
    direction?: "YES" | "NO"
    amount?: number
    content?: string
    timestamp: string
  }>
}

interface MarketDetailClientProps {
  market: Market
}

export function MarketDetailClient({ market }: MarketDetailClientProps) {
  const [betDirection, setBetDirection] = useState<"yes" | "no" | null>(null)
  const [betAmount, setBetAmount] = useState("")
  const [selectedAmount, setSelectedAmount] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState("")
  const [isConnecting, setIsConnecting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `$${(volume / 1000000).toFixed(1)}M`
    }
    if (volume >= 1000) {
      return `$${(volume / 1000).toFixed(0)}K`
    }
    return `$${volume.toLocaleString()}`
  }

  const handleAmountSelect = (value: string) => {
    setSelectedAmount(value)
    setBetAmount(value)
  }

  const connectWallet = useCallback(
    async (provider: "metamask" | "trust" | "walletconnect") => {
      if (isConnecting) return

      setIsConnecting(true)
      try {
        // Simulate wallet connection
        await new Promise<void>((resolve) => {
          setTimeout(() => {
            const mockAddress = "0x742d35Cc6634C0532925a3b8D4C9db96590b5b8e"
            setWalletAddress(mockAddress)
            setIsConnected(true)
            resolve()
          }, 1500)
        })
      } catch (error) {
        console.error(`Failed to connect ${provider}:`, error)
      } finally {
        setIsConnecting(false)
      }
    },
    [isConnecting],
  )

  const handlePlaceBet = () => {
    if (!isConnected || !betDirection) {
      return
    }

    console.log(`[v0] Placing ${betDirection} bet for $${betAmount}`)
    setShowSuccess(true)

    setTimeout(() => {
      setShowSuccess(false)
      setBetDirection(null)
      setBetAmount("")
      setSelectedAmount(null)
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Market Header */}
            <Card className="border-border">
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-border flex-shrink-0">
                    <img
                      src={market.companyLogo || "/placeholder.svg"}
                      alt={market.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {market.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{market.company}</span>
                    </div>
                    <h1 className="text-2xl font-bold text-card-foreground mb-2">{market.question}</h1>
                    <p className="text-sm text-muted-foreground leading-relaxed">{market.description}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-card-foreground">{formatVolume(market.totalVolume)}</div>
                    <div className="text-xs text-muted-foreground">Total Volume</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-card-foreground">{market.totalBets.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">Total Bets</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-card-foreground">{market.daysLeft}d</div>
                    <div className="text-xs text-muted-foreground">Days Left</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Betting Interface */}
            <Card className="border-border">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-card-foreground mb-4">Place Your Bet</h2>

                {/* Yes/No Selection */}
                <div className="flex justify-center gap-8 mb-6">
                  <div
                    className={cn(
                      "cursor-pointer transition-all",
                      betDirection === "yes" && "ring-4 ring-success/30 rounded-full",
                    )}
                    onClick={() => setBetDirection("yes")}
                  >
                    <CircularProgress percentage={market.yesPct} label="Yes" color="#22c55e" size={80} />
                  </div>
                  <div
                    className={cn(
                      "cursor-pointer transition-all",
                      betDirection === "no" && "ring-4 ring-destructive/30 rounded-full",
                    )}
                    onClick={() => setBetDirection("no")}
                  >
                    <CircularProgress percentage={market.noPct} label="No" color="#ef4444" size={80} />
                  </div>
                </div>

                {betDirection && (
                  <div className="space-y-4">
                    {/* Wallet Connection */}
                    {!isConnected ? (
                      <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-3">
                          <Wallet className="w-5 h-5 text-primary" />
                          <h3 className="font-semibold text-card-foreground">Connect Wallet to Place Bet</h3>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">
                          Connect your wallet to participate in this prediction market.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                          <Button
                            onClick={() => connectWallet("metamask")}
                            disabled={isConnecting}
                            className="bg-orange-500 hover:bg-orange-600 text-white"
                          >
                            {isConnecting ? "Connecting..." : "MetaMask"}
                          </Button>
                          <Button
                            onClick={() => connectWallet("trust")}
                            disabled={isConnecting}
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                          >
                            {isConnecting ? "Connecting..." : "Trust Wallet"}
                          </Button>
                        </div>
                        <Button
                          onClick={() => connectWallet("walletconnect")}
                          disabled={isConnecting}
                          className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white"
                        >
                          {isConnecting ? "Connecting..." : "WalletConnect"}
                        </Button>
                      </div>
                    ) : (
                      <div className="bg-success/10 border border-success/20 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Wallet className="w-5 h-5 text-success" />
                          <span className="font-medium text-success">Wallet Connected</span>
                        </div>
                        <p className="text-sm text-success/80">
                          {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
                        </p>
                      </div>
                    )}

                    {/* Bet Amount */}
                    <div>
                      <label className="block text-sm font-medium text-card-foreground mb-2">Bet Amount</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                          $
                        </span>
                        <Input
                          type="number"
                          placeholder="Enter amount..."
                          value={betAmount}
                          onChange={(e) => setBetAmount(e.target.value)}
                          className="pl-8 border-2 border-border rounded-lg focus:border-primary"
                          disabled={!isConnected}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Range: $1 - $10K</p>
                    </div>

                    {/* Quick Amount Buttons */}
                    <div className="flex gap-2">
                      {["10", "50", "100", "500"].map((value) => (
                        <Button
                          key={value}
                          variant="outline"
                          size="sm"
                          disabled={!isConnected}
                          className={cn(
                            "rounded-lg border-2 font-medium flex-1",
                            selectedAmount === value
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-border hover:border-border/80",
                          )}
                          onClick={() => handleAmountSelect(value)}
                        >
                          ${value}
                        </Button>
                      ))}
                    </div>

                    {/* Place Bet Button */}
                    <Button
                      onClick={handlePlaceBet}
                      disabled={!isConnected || !betAmount || Number(betAmount) < 1 || Number(betAmount) > 10000}
                      className={cn(
                        "w-full rounded-lg py-6 font-semibold text-white text-lg transition-all duration-200",
                        betDirection === "yes"
                          ? "bg-success hover:bg-success/90 disabled:bg-muted"
                          : "bg-destructive hover:bg-destructive/90 disabled:bg-muted",
                      )}
                    >
                      {isConnected ? `Place ${betDirection.toUpperCase()} Bet` : "Connect Wallet to Bet"}
                    </Button>
                  </div>
                )}

                {/* Success Message */}
                {showSuccess && (
                  <div className="mt-4 bg-success/10 border border-success/20 rounded-xl p-4">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-success" />
                      <span className="font-semibold text-success">Bet placed successfully!</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Market Rules */}
            <Card className="border-border">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-card-foreground mb-4">Market Rules</h2>
                <ul className="space-y-2">
                  {market.rules.map((rule, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Market Info */}
            <Card className="border-border">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Created</span>
                  <span className="font-medium text-card-foreground">{market.createdAt}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Expires</span>
                  <span className="font-medium text-card-foreground">{market.expiresAt}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Market ID</span>
                  <span className="font-mono text-xs text-card-foreground">{market.id}</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="border-border">
              <CardContent className="p-4">
                <h3 className="text-sm font-bold text-card-foreground mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {market.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 text-xs">
                      {activity.type === "bet" ? (
                        <TrendingUp className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      ) : (
                        <Users className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-card-foreground">
                          {activity.user}
                          {activity.type === "bet" && activity.direction && (
                            <span
                              className={cn(
                                "ml-1 font-bold",
                                activity.direction === "YES" ? "text-success" : "text-destructive",
                              )}
                            >
                              {activity.direction} ${activity.amount?.toLocaleString()}
                            </span>
                          )}
                        </div>
                        {activity.content && <div className="text-muted-foreground mt-1">{activity.content}</div>}
                        <div className="text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.timestamp}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
