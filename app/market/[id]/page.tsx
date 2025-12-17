import { MarketDetailClient } from "@/components/market-detail-client"

// Static market data - displayed for all generated market links
const STATIC_MARKET = {
  id: "via8hf",
  question: "Will OpenAI reach $350B valuation in 2025?",
  description:
    "This market will resolve to YES if OpenAI achieves a valuation of $350B or higher by December 31, 2025, based on official funding rounds or public filings.",
  company: "OpenAI",
  companyLogo: "/openai-logo-inspired-abstract.png",
  category: "Valuation",
  yesPct: 85,
  noPct: 15,
  totalVolume: 15000000,
  totalBets: 2847,
  daysLeft: 30,
  createdAt: "2024-12-01",
  expiresAt: "2025-12-31",
  creator: "market_creator_001",
  rules: [
    "Market resolves YES if OpenAI valuation reaches or exceeds $350B by Dec 31, 2025",
    "Valuation must be confirmed through official funding round or public filing",
    "Market resolves NO if deadline passes without reaching target valuation",
    "Disputed resolutions will be reviewed by community arbitration",
  ],
  recentActivity: [
    { type: "bet", user: "0x742d...5b8e", direction: "YES", amount: 5000, timestamp: "2 hours ago" },
    { type: "bet", user: "0x9a3f...2c1d", direction: "NO", amount: 1000, timestamp: "5 hours ago" },
    { type: "bet", user: "0x1b5e...7f9a", direction: "YES", amount: 10000, timestamp: "1 day ago" },
    {
      type: "comment",
      user: "0x4d2c...8b3e",
      content: "Recent funding suggests strong momentum",
      timestamp: "1 day ago",
    },
    { type: "bet", user: "0x6e8f...4a2c", direction: "YES", amount: 2500, timestamp: "2 days ago" },
  ],
}

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function MarketDetailPage({ params }: PageProps) {
  const { id } = await params

  // Update the market ID to match the requested one
  const market = {
    ...STATIC_MARKET,
    id: id,
  }

  return <MarketDetailClient market={market} />
}
