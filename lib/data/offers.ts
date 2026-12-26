export interface Offer {
  id: "coaching" | "practice" | "projects" | "talks"
  name: string
  href: string
  /** Label and audience line for the home page block. Offers without them are not in the block. */
  choice?: { label: string; audience: string }
}

export const offers: Offer[] = [
  {
    id: "coaching",
    name: "Coaching",
    href: "https://coaching.thefutureproof.company",
    choice: {
      label: "Coach me",
      audience: "For one owner or leader. One-to-one.",
    },
  },
  {
    id: "practice",
    name: "The practice",
    href: "https://practice.thefutureproof.company",
    choice: {
      label: "Train my team",
      audience: "For small groups and teams. Live online.",
    },
  },
  {
    id: "projects",
    name: "Projects",
    href: "/services",
    choice: {
      label: "Build it for us",
      audience: "For companies that want it built for them.",
    },
  },
  {
    // No page yet: talks go to the discovery call.
    id: "talks",
    name: "Talks",
    href: "https://cal.com/we-are-futureproof/free-discovery-call?t=talks",
  },
]
