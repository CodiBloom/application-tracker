"use client";

import { InterviewDetail } from "@/app/lib/definitions";
import { 
    BuildingOfficeIcon, 
    ClipboardDocumentListIcon, 
    WindowIcon, 
    CalendarIcon, 
    ClockIcon,
    BookOpenIcon,
    CheckCircleIcon,
    XCircleIcon
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { Button } from "@/app/ui/button";
import { updateInterview, InterviewState } from "@/app/lib/actions";
import { useActionState } from "react";

export default function InterviewDetailView({
    interview
}: {
    interview: InterviewDetail;
}) {
    const updateInterviewWithId = updateInterview.bind(null, interview.id.toString());
    const initialState: InterviewState = { message: null, errors: {} };
    const [state, formAction] = useActionState(updateInterviewWithId, initialState);

    return (
        <form action={formAction}>
            <div className="rounded-md bg-black-50 p-4 md:p-6" aria-describedby="database-error">
                {/* Company Name - Read Only */}
                <div className="mb-4">
                    <label htmlFor="company_name" className="mb-2 block text-sm font-medium">
                        Company Name
                    </label>
                    <div className="relative">
                        <p
                            id="company_name"
                            className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 text-sm placeholder:text-gray-500"
                        >{interview.company_name}</p>
                        <BuildingOfficeIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-blue-300" />
                    </div>
                </div>

                {/* Job Title - Read Only */}
                <div className="mb-4">
                    <label htmlFor="job_title" className="mb-2 block text-sm font-medium">
                        Job Title
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                            <p
                                id="job_title"
                                className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 text-sm placeholder:text-gray-500"
                            >{interview.job_title}</p>
                            <ClipboardDocumentListIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-blue-300" />
                        </div>
                    </div>
                </div>

                {/* Job URL - Read Only */}
                <div className="mb-4">
                    <label htmlFor="job_url" className="mb-2 block text-sm font-medium">
                        Job Posting URL
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                            <p
                                id="job_url"
                                className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 text-sm placeholder:text-gray-500"
                            >
                                <a 
                                    href={interview.job_url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-blue-300 hover:text-blue-200 hover:underline"
                                >
                                    {interview.job_url}
                                </a>
                            </p>
                            <WindowIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-blue-300" />
                        </div>
                    </div>
                </div>

                {/* Interview Date - Read Only */}
                <div className="mb-4">
                    <label htmlFor="interview_date" className="mb-2 block text-sm font-medium">
                        Interview Date
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                            <p
                                id="interview_date"
                                className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 text-sm placeholder:text-gray-500"
                            >{interview.interview_date.toDateString()}</p>
                            <CalendarIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-blue-300" />
                        </div>
                    </div>
                </div>

                {/* Interview Time - Read Only */}
                <div className="mb-4">
                    <label htmlFor="interview_time" className="mb-2 block text-sm font-medium">
                        Interview Time
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                            <p
                                id="interview_time"
                                className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 text-sm placeholder:text-gray-500"
                            >{interview.interview_time.toString()}</p>
                            <ClockIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-blue-300" />
                        </div>
                    </div>
                </div>

                {/* Interview Status - Editable */}
                <fieldset>
                    <legend className="mb-2 block text-sm font-medium">
                        Set Interview Status
                    </legend>
                    <div className="rounded-md border border-blue-300 bg-black px-[14px] py-3">
                        <div className="flex gap-4">
                            <div className="flex items-center">
                                <input
                                    id="upcoming"
                                    name="interview_status"
                                    type="radio"
                                    value="upcoming"
                                    defaultChecked={interview.interview_status === "upcoming"}
                                    className="h-4 w-4 cursor-pointer border-blue-300 bg-black-100 text-gray-600"
                                    aria-describedby="status-error"
                                />
                                <label
                                    htmlFor="upcoming"
                                    className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-blue-300 px-3 py-1.5 text-xs font-medium text-gray-800"
                                >
                                    Upcoming <ClockIcon className="h-4 w-4" />
                                </label>
                            </div>
                            <div className="flex items-center">
                                <input
                                    id="past"
                                    name="interview_status"
                                    type="radio"
                                    value="past"
                                    defaultChecked={interview.interview_status === "past"}
                                    className="h-4 w-4 cursor-pointer border-blue-300 bg-black-100 text-gray-600"
                                    aria-describedby="status-error"
                                />
                                <label
                                    htmlFor="past"
                                    className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-blue-300 px-3 py-1.5 text-xs font-medium text-gray-800"
                                >
                                    Past <CheckCircleIcon className="h-4 w-4" />
                                </label>
                            </div>
                            <div className="flex items-center">
                                <input
                                    id="cancelled"
                                    name="interview_status"
                                    type="radio"
                                    value="cancelled"
                                    defaultChecked={interview.interview_status === "cancelled"}
                                    className="h-4 w-4 cursor-pointer border-blue-300 bg-black-100 text-gray-600"
                                    aria-describedby="status-error"
                                />
                                <label
                                    htmlFor="cancelled"
                                    className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-blue-300 px-3 py-1.5 text-xs font-medium text-gray-800"
                                >
                                    Cancelled <XCircleIcon className="h-4 w-4" />
                                </label>
                            </div>
                        </div>
                        <div id="status-error" aria-live="polite" aria-atomic="true">
                            {state.errors?.interview_status &&
                                state.errors.interview_status.map((error: string) => (
                                    <p className="mt-2 text-sm text-red-500" key={error}>
                                        {error}
                                    </p>
                                ))
                            }
                        </div>
                    </div>
                </fieldset>

                {/* Notes - Editable */}
                <div className="mb-4">
                    <label htmlFor="notes" className="mb-2 block text-sm font-medium">
                        Notes
                    </label>
                    <div className="relative mt-2 rounded-md">
                        <div className="relative">
                            <textarea
                                id="notes"
                                name="notes"
                                defaultValue={interview.notes || ""}
                                placeholder="..."
                                className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 text-sm placeholder:text-gray-500"
                                rows={5}
                                aria-describedby="notes-error"
                            />
                            <BookOpenIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-blue-300" />
                        </div>
                    </div>
                    <div id="notes-error" aria-live="polite" aria-atomic="true">
                        {state.errors?.notes &&
                            state.errors.notes.map((error: string) => (
                                <p className="mt-2 text-sm text-red-500" key={error}>
                                    {error}
                                </p>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div id="database-error" aria-live="polite" aria-atomic="true">
                {state.message &&
                    <p className="mt-2 text-sm text-red-500" key={state.message}>
                        {state.message}
                    </p>
                }
            </div>
            <div className="mt-6 flex justify-end gap-4">
                <Link
                    href="/dashboard/interviews"
                    className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-400"
                >
                    Back to Interviews
                </Link>
                <Link
                    href={`/dashboard/jobs/${interview.job_id}/edit`}
                    className="flex h-10 items-center rounded-lg bg-gray-700 px-4 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                >
                    View Related Job
                </Link>
                <Button type="submit">Save Changes</Button>
            </div>
        </form>
    )
}