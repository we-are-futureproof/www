"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePostHog } from "posthog-js/react"
import type { Offer } from "../lib/data/offers"

interface OfferLinkProps {
  offer: Offer
  location: "home" | "header" | "mobile_menu" | "footer"
  className?: string
  onClick?: () => void
  children: ReactNode
}

export default function OfferLink({ offer, location, className, onClick, children }: OfferLinkProps) {
  const posthog = usePostHog()
  return (
    <Link
      href={offer.href}
      className={className}
      onClick={() => {
        posthog.capture("offer_click", { offer: offer.id, location })
        onClick?.()
      }}
    >
      {children}
    </Link>
  )
}
