"use client"

import { Button } from "@/components/ui/button"

interface HomePageProps {
  onNavigate: (page: string) => void
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Welcome to VIBE
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Experience smooth page transitions with beautiful GSAP animations. Click any navigation button to see the
              loader in action.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => onNavigate("/about")}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Try Animation
              </Button>
              <Button variant="outline" size="lg" onClick={() => onNavigate("/services")}>
                Explore More
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
