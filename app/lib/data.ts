import sql from "./db";
import {
    Job,
    JobsTable,
    Contact,
    InterviewsTable,
    InterviewJob,
    InterviewDetail
} from "./definitions";

const JOBS_ITEMS_PER_PAGE = 6;
const CONTACTS_ITEMS_PER_PAGE=10;
const INTERVIEWS_ITEMS_PER_PAGE=20;

export async function fetchApplications() {
    try {
        const data = await sql<Job[]>`SELECT * FROM jobs`;
        return data;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch revenue data.");
    }
};

export async function fetchJobsPages(query: string | number) {
    try {
        const data = await sql`
            SELECT COUNT(*)
            FROM jobs
            WHERE
                company_name ILIKE ${`%${query}%`} OR
                job_title ILIKE ${`%${query}%`} OR
                notes ILIKE ${`%${query}%`}
        `;

        const totalPages = Math.ceil(Number(data[0].count) / JOBS_ITEMS_PER_PAGE);
        return totalPages;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch total number of jobs.");
    }
};

export async function fetchFilteredJobs(
    query: string,
    currentPage: number,
) {
    const offset = (currentPage - 1) * JOBS_ITEMS_PER_PAGE;

    try {
        const jobs = await sql<JobsTable[]>`
            SELECT
                id,
                company_name,
                job_title,
                status,
                applied_on,
                last_updated
            FROM jobs
            WHERE
                company_name ILIKE ${`%${query}%`} OR
                job_title ILIKE ${`%${query}%`} OR
                notes ILIKE ${`%${query}%`}
            ORDER BY last_updated DESC
            LIMIT ${JOBS_ITEMS_PER_PAGE} OFFSET ${offset}
        `;

        return jobs;
    } catch (error) {
        console.error("Data Error:", error);
        throw new Error("Failed to fetch jobs.");
    }
};

export async function fetchJobById(id: string) {
    try {
        const job = await sql<Job[]>`
            SELECT *
            FROM jobs
            WHERE id = ${id}
        `
        return job[0];
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch job.");
    }
};

export async function fetchFilteredContacts(
    query: string,
    currentPage: number,
) {
    const offset = (currentPage - 1) * CONTACTS_ITEMS_PER_PAGE;

    try {
        const contacts = await sql<Contact[]>`
            SELECT *
            FROM contacts
            WHERE
                contact_name ILIKE ${`%${query}%`} OR
                contact_email ILIKE ${`%${query}%`}
            LIMIT ${CONTACTS_ITEMS_PER_PAGE} OFFSET ${offset}
        `;

        return contacts;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch contacts.");
    }
};

export async function fetchContactsPages(query: string | number) {
    try {
        const data = await sql`
            SELECT COUNT(*)
            FROM contacts
            WHERE
                contact_name ILIKE ${`%${query}%`} OR
                contact_email ILIKE ${`%${query}%`}
        `;

        const totalPages = Math.ceil(Number(data[0].count) / CONTACTS_ITEMS_PER_PAGE);
        return totalPages;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch total number of jobs.");
    }
};

export async function fetchFilteredInterviews (
    query: string,
    currentPage: number,
) {
    const offset = (currentPage - 1) * INTERVIEWS_ITEMS_PER_PAGE;

    try {
        const interviews = await sql<InterviewsTable[]>`
            SELECT
                interviews.id,
                interviews.interview_date,
                interviews.interview_time,
                interviews.interview_status,
                jobs.company_name,
                jobs.job_title
            FROM interviews
            JOIN jobs ON interviews.job = jobs.id
            WHERE
                jobs.company_name ILIKE ${`%${query}%`} OR
                jobs.job_title ILIKE ${`%${query}%`}
            ORDER BY last_updated DESC
            LIMIT ${INTERVIEWS_ITEMS_PER_PAGE} OFFSET ${offset}
        `;

        return interviews;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch interviews.");
    }
};

export async function fetchInterviewsPages(query: string | number) {
    try {
        const data = await sql`
            SELECT COUNT(*)
            FROM interviews
            JOIN jobs ON interviews.job = jobs.id

        `;

        const totalPages = Math.ceil(Number(data[0].count) / INTERVIEWS_ITEMS_PER_PAGE);
        return totalPages;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch total number of interviews.");
    }
};

export async function fetchJobsForDropdown() {
    try {
        const jobs = await sql<InterviewJob[]>`
            SELECT
                id,
                company_name,
                job_title
            FROM jobs;
        `;

        return jobs;
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch jobs for interview dropdown.");
    }
};

export async function fetchContactById(id: string) {
    try {
        const contact = await sql<Contact[]>`
            SELECT *
            FROM contacts
            WHERE id = ${id}
        `
        return contact[0];
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch contact.");
    }
};

export async function fetchInterviewById(id: string) {
    try {
        const interview = await sql<InterviewDetail[]>`
            SELECT
                interviews.id,
                interviews.interview_date,
                interviews.interview_time,
                interviews.interview_status,
                interviews.notes,
                jobs.id as job_id,
                jobs.company_name,
                jobs.job_title,
                jobs.job_url
            FROM interviews
            JOIN jobs ON interviews.job = jobs.id
            WHERE interviews.id = ${id}
        `
        return interview[0];
    } catch (error) {
        console.error("Database Error:", error);
        throw new Error("Failed to fetch interview.");
    }
};
