import { mockFounders } from "@/lib/founders-data"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FounderDetailClient } from "@/components/founder-detail-client"

interface FounderDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function FounderDetailPage({ params }: FounderDetailPageProps) {
  const { id } = await params
  const founder = mockFounders.find((f) => f.id === id)

  if (!founder) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4 text-foreground">Founder Not Found</h1>
          <Link href="/founders">
            <Button>Back to Founders</Button>
          </Link>
        </div>
      </div>
    )
  }

  return <FounderDetailClient founder={founder} />
}
