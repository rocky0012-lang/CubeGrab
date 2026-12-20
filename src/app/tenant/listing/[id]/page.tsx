import { BackButton } from "@/components/reusable/back-button";
import ListingDetails from "@/components/sections/tenant/listing-details";
import ListingGallery from "@/components/sections/tenant/listing-gallery";
import ListingHeader from "@/components/sections/tenant/listing-header";

interface ListingDetailsPageProps {
    params: Promise<{ id: string }>;
}

export default async function ListingDetailsPage({ params }: ListingDetailsPageProps) {
    const { id } = await params;


    return (
        <main className="flex flex-col w-full h-full py-2 px-2 mt-0">

            {/* Listing images */}
            <div className="relative mt-4">
                <BackButton
                    href="/tenant/browse-listings"
                    label="Back to Listings"
                    className="absolute left-3 top-3 z-30 size-12 shrink-0 justify-center gap-0 rounded-full border border-white/60 bg-black/50 px-0 py-0 text-white backdrop-blur-sm hover:bg-black/70 hover:text-white [&>span]:sr-only"
                />
                <ListingGallery
                    verified
                    featured
                    images={[
                        { imageUrl: "/images/listing1.jpg" },
                        { imageUrl: "/images/listing2.jpg" },
                        { imageUrl: "/images/listing3.jpg" },
                        { imageUrl: "/images/listing4.jpg" },
                        { imageUrl: "/images/listing5.jpg" },
                        { imageUrl: "/images/listing6.jpg" },
                        { imageUrl: "/images/listing7.jpg" },
                    ]}
                />
            </div>

            {/* Listing Header */}
            <ListingHeader
                id={id}
                title="Modern Apartment in the City Center"
                location="Toronto, Canada"
                price={5000}
                pricePeriod="month"
                rating={4.8}
                reviewCount={120}
            />

            {/* Listing Details */}
            <ListingDetails
                propertyName="Modern Apartment in the City Center"
                amenities={[
                    "Wi-Fi",
                    "Parking",
                    "Gym",
                    "Pool",
                    "Pet Friendly"
                ]}
            />

        </main>
    )
}