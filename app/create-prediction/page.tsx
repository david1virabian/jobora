"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Copy, Check, ExternalLink, Share2, TrendingUp, X } from "lucide-react"
import { CircularProgress } from "@/components/circular-progress"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function CreatePredictionPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [currentStep, setCurrentStep] = useState(0)

  // Step 1: Details
  const [question, setQuestion] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [marketType, setMarketType] = useState("binary")
  const [options, setOptions] = useState(["", ""])
  const [deadline, setDeadline] = useState("")
  const [resolutionSource, setResolutionSource] = useState("")
  const [tags, setTags] = useState<string[]>([])
  const [tagInput, setTagInput] = useState("")

  // Step 2: Deposit
  const [role, setRole] = useState("bettor")
  const [depositAmount, setDepositAmount] = useState("")
  const [currency, setCurrency] = useState("USDC")

  // Step 3: Share
  const [marketCreated, setMarketCreated] = useState(false)
  const [shareLink, setShareLink] = useState("")
  const [copied, setCopied] = useState(false)

  const categories = ["AI", "Crypto", "Macro", "Politics", "Sports", "Other"]

  const canProceedStep1 = question && marketType && deadline && resolutionSource
  const canProceedStep2 = depositAmount && currency

  const handleAddOption = () => {
    setOptions([...options, ""])
  }

  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index))
  }

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options]
    newOptions[index] = value
    setOptions(newOptions)
  }

  const handleAddTag = () => {
    if (tagInput && !tags.includes(tagInput)) {
      setTags([...tags, tagInput])
      setTagInput("")
    }
  }

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag))
  }

  const handleCreateMarket = () => {
    // Simulate market creation
    setTimeout(() => {
      setMarketCreated(true)
      const marketId = Math.random().toString(36).substring(7)
      const generatedLink = `https://predictr.app/market/${marketId}`
      console.log("[v0] Generated market link:", generatedLink)
      setShareLink(generatedLink)
      setCurrentStep(2)
      toast({
        title: "Market created successfully!",
        description: "Your prediction market is now live and ready to share.",
      })
    }, 1500)
  }

  const getMarketId = () => {
    if (!shareLink) return null
    const parts = shareLink.split("/market/")
    return parts[1] || null
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast({
      title: "Link copied!",
      description: "Share link copied to clipboard.",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => router.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">Create a Prediction Market</h1>
            <p className="text-muted-foreground">
              Configure your market, make a deposit, and get a viral shareable link
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div>
            <Tabs value={currentStep.toString()} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="0" disabled={currentStep !== 0}>
                  1. Details
                </TabsTrigger>
                <TabsTrigger value="1" disabled={currentStep !== 1}>
                  2. Deposit
                </TabsTrigger>
                <TabsTrigger value="2" disabled={currentStep !== 2}>
                  3. Share & Track
                </TabsTrigger>
              </TabsList>

              {/* Step 1: Details */}
              <TabsContent value="0" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Market Details</CardTitle>
                    <CardDescription>Define your prediction market parameters</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="question">Prediction Question *</Label>
                      <Input
                        id="question"
                        placeholder="Will OpenAI reach $350B valuation in 2025?"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Optional background info and context..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="min-h-20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Category</Label>
                      <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => (
                          <Badge
                            key={cat}
                            variant={category === cat ? "default" : "outline"}
                            className="cursor-pointer"
                            onClick={() => setCategory(cat)}
                          >
                            {cat}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Market Type *</Label>
                      <RadioGroup value={marketType} onValueChange={setMarketType}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="binary" id="binary" />
                          <Label htmlFor="binary" className="font-normal cursor-pointer">
                            Binary (Yes/No)
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="multiple" id="multiple" />
                          <Label htmlFor="multiple" className="font-normal cursor-pointer">
                            Multiple Choice
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {marketType === "binary" && (
                      <div className="p-4 bg-muted rounded-lg space-y-2">
                        <p className="text-sm font-medium">Preview Options:</p>
                        <div className="flex gap-4">
                          <div className="flex-1 p-3 bg-green-500/10 border border-green-500/20 rounded-md">
                            <p className="text-sm font-medium text-green-700 dark:text-green-400">Yes</p>
                          </div>
                          <div className="flex-1 p-3 bg-red-500/10 border border-red-500/20 rounded-md">
                            <p className="text-sm font-medium text-red-700 dark:text-red-400">No</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {marketType === "multiple" && (
                      <div className="space-y-3">
                        <Label>Answer Options</Label>
                        {options.map((option, index) => (
                          <div key={index} className="flex gap-2">
                            <Input
                              placeholder={`Option ${index + 1}`}
                              value={option}
                              onChange={(e) => handleOptionChange(index, e.target.value)}
                            />
                            {options.length > 2 && (
                              <Button variant="outline" size="icon" onClick={() => handleRemoveOption(index)}>
                                <X className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        ))}
                        <Button variant="outline" onClick={handleAddOption} className="w-full bg-transparent">
                          Add Option
                        </Button>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="deadline">Trading Deadline *</Label>
                      <Input
                        id="deadline"
                        type="datetime-local"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                      />
                      <p className="text-xs text-muted-foreground">After this time, new trades will be disabled</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="source">Resolution Source *</Label>
                      <Input
                        id="source"
                        placeholder="e.g., Official company announcement or https://..."
                        value={resolutionSource}
                        onChange={(e) => setResolutionSource(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Tags</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Add a tag..."
                          value={tagInput}
                          onChange={(e) => setTagInput(e.target.value)}
                          onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                        />
                        <Button onClick={handleAddTag}>Add</Button>
                      </div>
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="cursor-pointer">
                              {tag}
                              <X className="h-3 w-3 ml-1" onClick={() => handleRemoveTag(tag)} />
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-end">
                      <Button onClick={() => setCurrentStep(1)} disabled={!canProceedStep1}>
                        Next: Deposit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Step 2: Deposit */}
              <TabsContent value="1" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Deposit & Role</CardTitle>
                    <CardDescription>Define your economic role and initial deposit</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label>How do you want to start?</Label>
                      <RadioGroup value={role} onValueChange={setRole}>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="bettor" id="bettor" />
                          <Label htmlFor="bettor" className="font-normal cursor-pointer">
                            First Bettor
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="liquidity" id="liquidity" />
                          <Label htmlFor="liquidity" className="font-normal cursor-pointer">
                            Liquidity Provider
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="amount">Deposit Amount *</Label>
                      <Input
                        id="amount"
                        type="number"
                        placeholder="100"
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Currency *</Label>
                      <Select value={currency} onValueChange={setCurrency}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="USDC">USDC</SelectItem>
                          <SelectItem value="USDT">USDT</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <p className="text-sm font-medium">Summary:</p>
                      {role === "bettor" && (
                        <p className="text-sm text-muted-foreground">
                          You will be the first to stake on this market. Others can follow your lead.
                        </p>
                      )}
                      {role === "liquidity" && (
                        <p className="text-sm text-muted-foreground">
                          You will provide initial liquidity to make this market tradeable.
                        </p>
                      )}
                    </div>

                    <Card className="bg-muted/50">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Deposit Summary</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Market:</span>
                          <span className="font-medium text-right max-w-[60%]">{question || "—"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Deadline:</span>
                          <span className="font-medium">{deadline || "—"}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Role:</span>
                          <span className="font-medium capitalize">{role}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Amount:</span>
                          <span className="font-medium">
                            {depositAmount} {currency}
                          </span>
                        </div>
                      </CardContent>
                    </Card>

                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => setCurrentStep(0)} className="flex-1">
                        Back
                      </Button>
                      <Button onClick={handleCreateMarket} disabled={!canProceedStep2} className="flex-1">
                        Confirm & Create Market
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Step 3: Share */}
              <TabsContent value="2" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Share & Track</CardTitle>
                    <CardDescription>Your prediction market is live!</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-lg text-center">
                      <Check className="h-12 w-12 text-green-500 mx-auto mb-3" />
                      <p className="font-medium text-lg mb-1">Market Created Successfully!</p>
                      <p className="text-sm text-muted-foreground">
                        Your deposit of {depositAmount} {currency} has been confirmed
                      </p>
                    </div>

                    <div className="space-y-3">
                      <Label>Shareable Link</Label>
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <Input value={shareLink} readOnly className="font-mono text-sm pr-10" />
                          {shareLink && (
                            <button
                              onClick={() => {
                                const marketId = getMarketId()
                                if (marketId) {
                                  console.log("[v0] Navigating to market:", marketId)
                                  router.push(`/market/${marketId}`)
                                }
                              }}
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 transition-colors cursor-pointer"
                              title="Go to market page"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                        <Button onClick={handleCopyLink} variant="outline" size="icon" title="Copy to clipboard">
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <Button variant="outline" className="w-full bg-transparent">
                        <Share2 className="h-4 w-4 mr-2" />
                        Share on Twitter
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full bg-transparent"
                        onClick={() => {
                          const marketId = getMarketId()
                          if (marketId) {
                            console.log("[v0] View Market clicked, navigating to:", marketId)
                            router.push(`/market/${marketId}`)
                          }
                        }}
                        disabled={!shareLink}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Market
                      </Button>
                    </div>

                    <Card className="bg-muted/50">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Embed Code</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Textarea
                          readOnly
                          value={`<iframe src="${shareLink}/embed" width="100%" height="400"></iframe>`}
                          className="font-mono text-xs min-h-20"
                        />
                      </CardContent>
                    </Card>

                    <div className="p-4 bg-muted rounded-lg space-y-2">
                      <p className="text-sm font-medium flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Track Performance
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Monitor your market's activity, volume, and predictions in your dashboard
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button asChild variant="outline" className="flex-1 bg-transparent">
                        <Link href="/">Go to Dashboard</Link>
                      </Button>
                      <Button asChild className="flex-1">
                        <Link href="/create-prediction">Create Another</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right: Live Preview */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Live Preview</CardTitle>
                <CardDescription>See how your prediction will look</CardDescription>
              </CardHeader>
              <CardContent>
                <Card className="border-2">
                  <CardHeader>
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                        <TrendingUp className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">
                          {question || "Your prediction question will appear here"}
                        </h3>
                        {description && <p className="text-sm text-muted-foreground">{description}</p>}
                        {category && (
                          <Badge variant="outline" className="mt-2">
                            {category}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {marketType === "binary" && (
                      <div className="flex justify-center gap-8">
                        <div className="text-center">
                          <CircularProgress percentage={75} size={80} strokeWidth={8} color="green" />
                          <p className="text-sm text-muted-foreground mt-2">Yes</p>
                        </div>
                        <div className="text-center">
                          <CircularProgress percentage={25} size={80} strokeWidth={8} color="red" />
                          <p className="text-sm text-muted-foreground mt-2">No</p>
                        </div>
                      </div>
                    )}

                    {marketType === "multiple" && options.filter((o) => o).length > 0 && (
                      <div className="space-y-2">
                        {options
                          .filter((o) => o)
                          .map((option, index) => (
                            <div key={index} className="p-3 bg-muted rounded-lg">
                              <p className="text-sm font-medium">{option}</p>
                            </div>
                          ))}
                      </div>
                    )}

                    <div className="border-t pt-4 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Volume:</span>
                        <span className="font-medium">{depositAmount ? `${depositAmount} ${currency}` : "—"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Deadline:</span>
                        <span className="font-medium">{deadline ? new Date(deadline).toLocaleDateString() : "—"}</span>
                      </div>
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
