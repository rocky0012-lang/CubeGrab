import React from 'react'
import {
    MapPin,
    Star
} from "lucide-react";

interface ListingHeaderProps {
    id: string;
    title: string;
    location: string;
    price: number;
    pricePeriod: string;
    rating: number;
    reviewCount: number;
    currency?: string;
}

const ListingHeader = ({ id, title, location, price, pricePeriod, rating, reviewCount, currency = "USD" /* currency = "KES" */ }: ListingHeaderProps) => {
  return (
    <div className="mt-4 w-full lg:w-3/4">
      <div className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 px-2 lg:gap-x-6">

        <h1 className="col-span-2 min-w-0 text-2xl font-semibold text-gray-900 dark:text-white lg:col-span-1">
          {title}
        </h1>

        <p className="col-start-1 row-start-2 mt-1 flex min-w-0 items-center gap-1 text-md text-gray-500 dark:text-gray-400">
          <MapPin className="h-4 w-4 shrink-0" />

          <span>
            {location}
          </span>
        </p>

        <div className="col-start-2 row-start-2 mt-1 flex shrink-0 flex-col items-end pr-0 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:pr-6">
          <span className="text-2xl font-semibold text-gray-900 dark:text-[var(--color-text-accent)]">
            {new Intl.NumberFormat("en-KE", { style: "currency", currency, maximumFractionDigits: 0 }).format(price)}

            <span className="ml-1 text-sm font-normal text-gray-500 dark:text-gray-400">
              / {pricePeriod}
            </span>
          </span>

          <div className="mt-1 flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />

            <span className="text-sm text-gray-600 dark:text-gray-400">
              {rating} ({reviewCount} reviews)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ListingHeader
