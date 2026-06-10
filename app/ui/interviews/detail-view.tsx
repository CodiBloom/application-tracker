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
import InterviewStatus from "@/app/ui/interviews/status";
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
        <div className="rounded-md bg-gray-50 p-4 md:p-6">
            <div className="mb-6">
                <h2 className="text-2xl font-semibold mb-4">Interview Details</h2>
            </div>

            <form action={formAction}>
                {/* Company Name - Read Only */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Company Name
                    </label>
                    <div className="relative">
                        <div className="peer block w-full rounded-md border border-gray-300 bg-gray-100 py-2 pl-10 pr-3 text-sm text-gray-600">
                            {interview.company_name}
                        </div>
                        <BuildingOfficeIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                    </div>
                </div>

                {/* Job Title - Read Only */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Job Title
                    </label>
                    <div className="relative">
                        <div className="peer block w-full rounded-md border border-gray-300 bg-gray-100 py-2 pl-10 pr-3 text-sm text-gray-600">
                            {interview.job_title}
                        </div>
                        <ClipboardDocumentListIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                    </div>
                </div>

                {/* Job URL - Read Only */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Job Posting URL
                    </label>
                    <div className="relative">
                        <div className="peer block w-full rounded-md border border-gray-300 bg-gray-100 py-2 pl-10 pr-3 text-sm">
                            <a 
                                href={interview.job_url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:text-blue-800 hover:underline"
                            >
                                {interview.job_url}
                            </a>
                        </div>
                        <WindowIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                    </div>
                </div>

                {/* Interview Date - Read Only */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Interview Date
                    </label>
                    <div className="relative">
                        <div className="peer block w-full rounded-md border border-gray-300 bg-gray-100 py-2 pl-10 pr-3 text-sm text-gray-600">
                            {interview.interview_date.toDateString()}
                        </div>
                        <CalendarIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                    </div>
                </div>

                {/* Interview Time - Read Only */}
                <div className="mb-4">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Interview Time
                    </label>
                    <div className="relative">
                        <div className="peer block w-full rounded-md border border-gray-300 bg-gray-100 py-2 pl-10 pr-3 text-sm text-gray-600">
                            {interview.interview_time.toString()}
                        </div>
                        <ClockIcon className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500" />
                    </div>
                </div>

                {/* Interview Status - Editable */}
                <fieldset className="mb-4">
                    <legend className="mb-2 block text-sm font-medium text-gray-700">
                        Interview Status
                    </legend>
                    <div className="rounded-md border border-blue-300 bg-white px-[14px] py-3">
                        <div className="flex gap-4">
                            <div className="flex items-center">
                                <input
                                    id="upcoming"
                                    name="interview_status"
                                    type="radio"
                                    value="upcoming"
                                    defaultChecked={interview.interview_status === "upcoming"}
                                    className="h-4 w-4 cursor-pointer border-blue-300 bg-gray-100 text-gray-600"
                                    aria-describedby="status-error"
                                />
                                <label
                                    htmlFor="upcoming"
                                    className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-blue-500 px-3 py-1.5 text-xs font-medium text-white"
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
                                    className="h-4 w-4 cursor-pointer border-blue-300 bg-gray-100 text-gray-600"
                                    aria-describedby="status-error"
                                />
                                <label
                                    htmlFor="past"
                                    className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-green-500 px-3 py-1.5 text-xs font-medium text-white"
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
                                    className="h-4 w-4 cursor-pointer border-blue-300 bg-gray-100 text-gray-600"
                                    aria-describedby="status-error"
                                />
                                <label
                                    htmlFor="cancelled"
                                    className="ml-2 flex cursor-pointer items-center gap-1.5 rounded-full bg-red-500 px-3 py-1.5 text-xs font-medium text-white"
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
                    <label htmlFor="notes" className="mb-2 block text-sm font-medium text-gray-700">
                        Notes
                    </label>
                    <div className="relative">
                        <textarea
                            id="notes"
                            name="notes"
                            defaultValue={interview.notes || ""}
                            placeholder="Add notes about the interview..."
                            className="peer block w-full rounded-md border border-blue-300 py-2 pl-10 pr-3 text-sm min-h-[120px] focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            aria-describedby="notes-error"
                        />
                        <BookOpenIcon className="pointer-events-none absolute left-3 top-3 h-[18px] w-[18px] text-gray-500" />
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

                {/* Success/Error Messages */}
                <div id="form-message" aria-live="polite" aria-atomic="true">
                    {state.message && !state.message.includes("Error") && (
                        <p className="mt-2 text-sm text-green-600 font-medium">
                            {state.message}
                        </p>
                    )}
                    {state.message && state.message.includes("Error") && (
                        <p className="mt-2 text-sm text-red-500">
                            {state.message}
                        </p>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex justify-between gap-4">
                    <Link
                        href="/dashboard/interviews"
                        className="flex h-10 items-center rounded-lg bg-gray-100 px-4 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-400"
                    >
                        Back to Interviews
                    </Link>
                    <div className="flex gap-4">
                        <Link
                            href={`/dashboard/jobs/${interview.job_id}/edit`}
                            className="flex h-10 items-center rounded-lg bg-gray-700 px-4 text-sm font-medium text-white transition-colors hover:bg-gray-800"
                        >
                            View Related Job
                        </Link>
                        <Button type="submit">Save Changes</Button>
                    </div>
                </div>
            </form>
        </div>
    )
}
