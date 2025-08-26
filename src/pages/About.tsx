"use client"

import { Button } from "@/components/ui/button"

interface AboutPageProps {
  onNavigate: (page: string) => void
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6 text-foreground">About VIBE</h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto">
              VIBE represents the perfect harmony of design and technology. Our animated transitions create seamless
              user experiences that captivate and engage.
            </p>
            <Button onClick={() => onNavigate("/")}>Back to Home</Button>
          </div>
        </div>
      </main>
    </div>
  )
}
