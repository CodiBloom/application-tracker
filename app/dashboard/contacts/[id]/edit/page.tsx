import Form from "@/app/ui/contacts/edit-form";
import Breadcrumbs from "@/app/ui/breadcrumbs";
import { fetchContactById } from "@/app/lib/data";
import { notFound } from "next/navigation";

export default async function Page(props: { params: Promise<{ id: string }> }) {
    const params = await props.params;
    const id = params.id
    const contact = await fetchContactById(id);

    if (!contact) {
        notFound();
    }

    return (
        <main>
            <Breadcrumbs
                breadcrumbs={[
                    { label: "Contacts", href: "/dashboard/contacts" },
                    {
                        label: "Edit Contact",
                        href: `dashboard/contacts/${id}/edit`,
                        active: true,
                    },
                ]}
            />
            <Form contact={contact} />
        </main>
    )
}