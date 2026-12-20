import { Field } from '@/components/ui/field'
import React from 'react'
import {
    Eye,
    LockKeyhole,
    Users,
    Trash,
} from 'lucide-react'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Avatar } from "@/components/base/avatar/avatar";

const visibilityOptions = [
    { label: "Public", value: "public" },
    { label: "Verified Landlords & Agents Only", value: "verified landlords" },
    { label: "Hide", value: "hide" },
];

export default function VisibilityPrivacy() {
  return (
    <div className="mt-0 flex h-full w-full flex-col justify-center">
        <h2 className="text-xl font-bold">Privacy and Security</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          control your data and limit who can see your information.
        </p>

        <div className="mt-2 flex flex-col w-full h-full items-start gap-4">
            <div className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                <div className="flex w-full flex-row items-start gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-400 dark:bg-blue-900">
                        <Eye />
                    </div>
                    <div className="flex w-full flex-col gap-1">
                        <h3 className="text-lg font-semibold">Profile Visibility and Discovery</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Choose who can see your profile and how you appear to others.
                        </p>
                    </div>
                </div>


                <div className="mt-2 flex w-full gap-5">
                    <div className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                        <h4 className="text-md font-semibold dark:text-gray-400">
                            Profile visibility status.
                        </h4>

                        <div className="mt-4 w-full">
                            <Field className="w-full">
                              <Select defaultValue="public">
                                <SelectTrigger aria-label="matchmaking">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectGroup>
                                    {visibilityOptions.map((option) => (
                                      <SelectItem key={option.value} value={String(option.value)}>
                                        {option.label}
                                      </SelectItem>
                                    ))}
                                  </SelectGroup>
                                </SelectContent>
                              </Select>
                            </Field>
                        </div>
                    </div>


                    <div className="flex w-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                        <div className="flex items-center space-x-2">
                          <Switch id="matchmaking" size="default" className='dark:bg-blue-600' />
                          <Label className="text-md">Allow verified agents to match properties to my budget and location preferences</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Switch id="matchmaking" size="default" className='dark:bg-blue-600' />
                            <div className="flex flex-col">
                                <Label className="text-md">Verified only interaction filter</Label>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  (Block unverified messages)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact and Financial Information Visibility */}
            <div className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                <div className="flex w-full flex-row items-start gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-400 dark:bg-blue-900">
                        <LockKeyhole />
                    </div>
                    <div className="flex w-full flex-col gap-1">
                        <h3 className="text-lg font-semibold">Contact and Financial Privacy</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Keep your contact details and financial information private and secure.
                        </p>
                    </div>
                </div>


                <div className="mt-2 flex w-full gap-5">
                    <div className="flex w-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                        <div className="flex items-center space-x-2">
                            <Switch id="mask-phone" size="default" className='dark:bg-blue-600' />
                            <Label className="text-md">Mask my real phone number and email (use in-app relay)</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Switch id="mask-address" size="default" className='dark:bg-blue-600' />
                            <Label className="text-md">Hide exact real residential address untill lease approval</Label>
                        </div>

                        <div className="flex items-center space-x-2">
                            <Switch id="display-review" size="default" className='dark:bg-blue-600' />
                            <Label className="text-md">Display my review score</Label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Landlord and Agency permissions */}
            <div className="flex w-full flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors duration-150 dark:border-slate-800 dark:bg-slate-950 sm:p-5">
                <div className="flex w-full flex-row items-start gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-400 dark:bg-blue-900">
                        <Users />
                    </div>
                    <div className="flex w-full flex-col gap-1">
                        <h3 className="text-lg font-semibold">Active Landlord and Agency Permissions</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Manage which landlords and agencies can view your information.
                        </p>
                    </div>
                </div>


                <div className="mt-2 flex w-full gap-5">
                    <table className="w-full min-w-[800px]">
                        <thead className="w-full border-b bg-slate-50 dark:bg-slate-900">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                    Landlord/Agency
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                    Access type
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                    Expires in
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                    Status
                                </th>

                                <th className="px-4 py-3 text-left text-sm font-semibold">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                          <tr className="hover:bg-slate-50 dark:hover:bg-slate-900/50">
                              <td className="flex px-4 py-3 gap-2 items-center">
                                <Avatar size="xl" alt="Olivia Rhye" src="https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80" />
                                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                      John Doe
                                  </p>
                              </td>
                              <td className="px-4 py-3">
                                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                      Full Access
                                  </p>
                              </td>
                              <td className="px-4 py-3">
                                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                                      30 days
                                  </p>
                              </td>
                              <td className="px-4 py-3">
                                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-700 dark:text-green-100">
                                      Active
                                  </span>
                              </td>
                              <td className="px-4 py-3">
                                  <Button variant="outline" className="text-md font-semibold text-red-600 hover:text-red-800 dark:text-red-500 dark:hover:text-red-600">
                                      <Trash />
                                      Revoke Access
                                  </Button>
                              </td>
                          </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
  )
}

