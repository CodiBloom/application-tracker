import Breadcrumbs from "@/app/ui/breadcrumbs";
import { fetchInterviewById } from "@/app/lib/data";
import { notFound } from "next/navigation";
import InterviewDetailView from "@/app/ui/interviews/detail-view";

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id
    const interview = await fetchInterviewById(id);

    if (!interview) {
        notFound();
    }

    return (
        <main>
            <Breadcrumbs
                breadcrumbs={[
                    { label: "Interviews", href: "/dashboard/interviews" },
                    {
                        label: "View Interview",
                        href: `/dashboard/interviews/${id}/view`,
                        active: true,
                    },
                ]}
            />
            <InterviewDetailView interview={interview} />
        </main>
    )
}
