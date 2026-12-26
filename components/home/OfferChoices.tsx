import { ArrowRight } from "lucide-react"
import OfferLink from "../OfferLink"
import { offers } from "../../lib/data/offers"

export default function OfferChoices() {
  return (
    <section aria-label="Choose how to work with us" className="border-b border-black bg-gray-100">
      <div className="container mx-auto px-4 py-4 md:py-6">
        <ul className="grid md:grid-cols-3 gap-2 md:gap-6">
          {offers.map((offer) => offer.choice && (
            <li key={offer.id}>
              <OfferLink
                offer={offer}
                location="home"
                className="group block h-full border border-black bg-white px-4 py-3 md:p-5 transition-colors hover:bg-black hover:text-white"
              >
                <span className="flex items-center justify-between text-lg md:text-xl font-bold">
                  {offer.choice.label}
                  <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
                <span className="mt-1 block font-sans text-sm md:text-base">{offer.choice.audience}</span>
              </OfferLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
