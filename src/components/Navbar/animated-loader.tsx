"use client"

import { gsap } from "gsap"
import { useEffect, useRef } from "react"

interface AnimatedLoaderProps {
  isVisible: boolean
  onComplete?: () => void
}

export function AnimatedLoader({ isVisible, onComplete }: AnimatedLoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null)
  const leftHalfRef = useRef<HTMLDivElement>(null)
  const rightHalfRef = useRef<HTMLDivElement>(null)
  const viRef = useRef<HTMLDivElement>(null)
  const beRef = useRef<HTMLDivElement>(null)
  const viCircleRef = useRef<HTMLDivElement>(null)
  const beCircleRef = useRef<HTMLDivElement>(null)
  const leftYearRef = useRef<HTMLDivElement>(null)
  const rightYearRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!loaderRef.current) return

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete()
      },
    })

    if (isVisible) {
      gsap.set([leftHalfRef.current, rightHalfRef.current], {
        x: (i) => (i === 0 ? "-100%" : "100%"),
        opacity: 1,
      })

      gsap.set(
        [
          viRef.current,
          beRef.current,
          viCircleRef.current,
          beCircleRef.current,
          leftYearRef.current,
          rightYearRef.current,
        ],
        {
          opacity: 0,
          scale: 0,
          y: 20,
        },
      )

      tl.to([leftHalfRef.current, rightHalfRef.current], {
        x: 0,
        duration: 1.2,
        ease: "power4.out",
      })
        .to(
          [viCircleRef.current, beCircleRef.current],
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.8,
            ease: "elastic.out(1, 0.6)",
          },
          "-=0.4",
        )
        .to(
          [viRef.current, beRef.current],
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(2)",
          },
          "-=0.3",
        )
        .to(
          [viRef.current, beRef.current],
          {
            y: -15,
            duration: 0.3,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
          },
          "-=0.2",
        )
        .to(
          [leftYearRef.current, rightYearRef.current],
          {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.5,
            ease: "bounce.out",
          },
          "-=0.3",
        )
        .to({}, { duration: 1.8 })
        .to([leftHalfRef.current, rightHalfRef.current], {
          x: (i) => (i === 0 ? "-120%" : "120%"),
          duration: 1.2,
          ease: "power4.in",
        })
        .to(
          loaderRef.current,
          {
            opacity: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.3",
        )
    } else {
      gsap.set(loaderRef.current, { opacity: 0 })
    }
  }, [isVisible, onComplete])

  if (!isVisible) return null

  return (
    <div ref={loaderRef} className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* Left Half */}
      <div
        ref={leftHalfRef}
        className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-blue-600 to-blue-500 flex items-center justify-end pr-0"
      >
        <div className="flex flex-col items-center gap-6">
          <div
            ref={viCircleRef}
            className="w-48 h-48 bg-white/20 rounded-l-full border-6 border-white/50 flex items-center justify-center relative shadow-2xl"
            style={{
              borderRight: "6px solid rgba(255, 255, 255, 0.8)",
              boxShadow: "0 0 40px rgba(255, 255, 255, 0.3)",
            }}
          >
            <span ref={viRef} className="text-white font-bold text-6xl tracking-wider drop-shadow-lg">
              VI
            </span>
          </div>
          <div
            ref={leftYearRef}
            className="text-white font-bold text-4xl tracking-wider opacity-0"
            style={{
              textShadow: "0 0 30px rgba(255, 255, 255, 0.9)",
            }}
          >
            20
          </div>
        </div>
      </div>

      {/* Right Half */}
      <div
        ref={rightHalfRef}
        className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-purple-600 to-purple-500 flex items-center justify-start pl-0"
      >
        <div className="flex flex-col items-center gap-6">
          <div
            ref={beCircleRef}
            className="w-48 h-48 bg-white/20 rounded-r-full border-6 border-white/50 flex items-center justify-center relative shadow-2xl"
            style={{
              borderLeft: "6px solid rgba(255, 255, 255, 0.8)",
              boxShadow: "0 0 40px rgba(255, 255, 255, 0.3)",
            }}
          >
            <span ref={beRef} className="text-white font-bold text-6xl tracking-wider drop-shadow-lg">
              BE
            </span>
          </div>
          <div
            ref={rightYearRef}
            className="text-white font-bold text-4xl tracking-wider opacity-0"
            style={{
              textShadow: "0 0 30px rgba(255, 255, 255, 0.9)",
            }}
          >
            25
          </div>
        </div>
      </div>
    </div>
  )
}
