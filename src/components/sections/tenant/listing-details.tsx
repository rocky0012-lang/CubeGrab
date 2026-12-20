"use client";

import React, { useState } from 'react'
import { Badge } from "@/components/ui/badge"
import Image from 'next/image';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
//import { Button } from '@/components/base/buttons/button';
import { Label } from '@/components/base/input/label';
import { Input } from '@/components/base/input/input';
import { AvatarLabelGroup } from '@/components/base/avatar/avatar-label-group';
import { BadgeCheck, CircleCheckBig, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button"
import { useProfileContext } from "@/providers/profile-provider";
import { Textarea } from "@/components/ui/textarea"
import { ReviewsSection } from "@/components/sections/tenant/tenantratingreviews"


interface ListingamenitiesProps {
  propertyName: string;
  amenities: string[];
}

const ListingDetails = ({ propertyName, amenities }: ListingamenitiesProps) => {
  const { profile, loading } = useProfileContext();

  const [message, setMessage] = useState("");
  const hasMessage = message.trim().length > 0;
  const [rating, setRating] = useState(0);

  return (
    <div className="mt-4 w-full">
        <div className="grid w-full grid-cols-1 gap-y-6 overflow-hidden rounded-xl lg:grid-cols-4 lg:gap-2">
                <div className="hidden lg:col-span-3 lg:flex lg:flex-wrap lg:gap-2">
                    {amenities.map((amenity) => (
                        <Badge
                            key={amenity}
                            className="
                            mt-2 flex h-8 flex-row gap-2
                            bg-blue-100 text-sm text-slate-900
                            hover:text-slate-900
                            dark:border-slate-700
                            dark:bg-secondary
                            dark:text-secondary-foreground
                            dark:hover:bg-slate-800
                            dark:hover:text-white
                            "
                        >
                            <span>{amenity}</span>
                        </Badge>
                    ))}
                </div>

                  <div className="order-1 flex min-w-0 flex-col items-start gap-2 pl-2 lg:col-span-2 lg:row-start-2">
                    <div className="flex flex-col gap-2">
                      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                        About this property
                      </h1>
                      <p className="text-md text-slate-700 dark:text-slate-300">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">

                    </div>
                  </div>
                  <div className="order-2 flex min-w-0 flex-col items-start gap-2 pl-2 lg:row-start-2">
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Amenities
                    </h1>
                    <div className="flex flex-col gap-3">
                      {amenities.map((amenity) => (
                        <div
                          key={amenity}
                          className="flex items-center gap-2"
                        >
                          <CircleCheckBig className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-500" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

            <div className="order-3 flex w-full min-w-0 flex-col gap-2 lg:col-start-4 lg:row-span-2 lg:row-start-1">

                {/* Owner card */}
                <Card className="w-full dark:bg-gray/10 rounded-lg">
                  <CardHeader>
                    <CardTitle className='text-2xl'>Contact Owner</CardTitle>
                  </CardHeader>
                    <CardContent>
                      <div className="flex flex-row items-center justify-between gap-2">
                          <AvatarLabelGroup
                              size="lg"
                              src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80"
                              status="online"
                              title="Olivia Rhye"
                              subtitle="Property Owner"
                          />

                          <div className="flex items-center gap-2">
                              <Badge
                                  className="
                                    h-10
                                    gap-2
                                    bg-transparent
                                    px-0
                                    text-lg
                                    font-bold
                                    text-emerald-600
                                    dark:bg-transparent
                                    dark:text-emerald-500
                                  "
                              >
                                  <BadgeCheck
                                    className="
                                      h-9
                                      w-9
                                      shrink-0
                                      text-emerald-600
                                      dark:text-emerald-500
                                    "
                                  />
                                  Verified
                                </Badge>
                          </div>
                      </div>

                      <div className="mt-3 flex flex-col gap-2.5">
                        <Input
                          isDisabled
                          label="Name"
                          hint="Your name is automatically referenced from your CubeGrab profile."
                          placeholder={profile?.full_name}
                          size="md"
                        />
                      </div>

                      <div className="mt-3 flex flex-col gap-2.5">
                        <Label htmlFor="text-bio">Message</Label>
                        <Textarea
                          id="text-bio"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Hi Olivia, I would like to know more about this listing."
                          className="resize-none h-24 rounded-md border border-alpha-black bg-white px-3 py-2 text-sm shadow-sm ring-1 dark:ring-blue-700 dark:bg-black dark:border-gray-700 dark:text-white"
                        />
                      </div>

                      <div className="mt-3 flex flex-col gap-2.5">
                        <Button
                          type="submit"
                          disabled={!hasMessage}
                          className={`h-11 w-full flex-row items-center justify-center gap-2 text-white transition-all duration-200 ${
                            hasMessage
                              ? "bg-blue-600 hover:bg-blue-500 cursor-pointer shadow-sm"
                              : "bg-blue-800 text-white/60 border-blue-500 cursor-not-allowed opacity-80 dark:bg-blue-950"
                          }`}
                        >
                          <span>Send Message</span>
                        </Button>
                      </div>
                    </CardContent>
                </Card>
            </div>
        </div>

          {/* Map Section */}
          <div className="mt-6 flex w-full flex-col gap-2 pl-2 lg:mt-4">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Location
            </h1>
            <div className="flex w-full flex-col gap-2">
              <div className="relative h-64 w-full overflow-hidden rounded-xl">
                <Image
                  src="/images/map.png"
                  alt="Map"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="mt-6 flex w-full flex-col gap-2 pl-2 lg:mt-4">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Rating this property
            </h1>
            <div className="flex w-full flex-col gap-2">
              <ReviewsSection />
            </div>
          </div>
    </div>
  )
}

export default ListingDetails
