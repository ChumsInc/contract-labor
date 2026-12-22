import type {WorkTicketGroup, WorkTicketResponse, WorkTicketWorkStatusItem} from "chums-types";
import {fetchJSON} from "@chumsinc/ui-utils";
import type {PostWorkTicketStatusProps} from "@/src/types";

export async function fetchWorkTicket(arg: string): Promise<WorkTicketResponse | null> {
    try {
        const params = new URLSearchParams();
        params.set('workTicketNo', arg);
        const url = `/api/v2/production/contract-labor/work-ticket.json?${params.toString()}`;
        return await fetchJSON<WorkTicketResponse>(url, {cache: 'no-cache'});
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchWorkTicket()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchWorkTicket()", err);
        return Promise.reject(new Error('Error in fetchWorkTicket()'));
    }
}

export async function fetchWorkTickets(): Promise<WorkTicketWorkStatusItem[]> {
    try {
        const params = new URLSearchParams({loc: 'HUR'})
        const url = `/api/v2/production/work-ticket/status.json?${params.toString()}`;
        const res = await fetchJSON<{ rows: WorkTicketWorkStatusItem[] }>(url, {cache: 'no-cache'});
        return res?.rows ?? [];

    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchWorkTickets()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchWorkTickets()", err);
        return Promise.reject(new Error('Error in fetchWorkTickets()'));
    }
}

export async function fetchWorkTicketGroups(): Promise<WorkTicketGroup[]> {
    try {
        const url = '/api/v2/production/work-ticket/status/groups.json?loc=HUR';
        const res = await fetchJSON<WorkTicketGroup[]>(url, {cache: 'no-cache'});
        return res ?? [];
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("()", err.message);
            return Promise.reject(err);
        }
        console.debug("()", err);
        return Promise.reject(new Error('Error in ()'));
    }
}

export async function postWorkTicketStatus(arg: PostWorkTicketStatusProps): Promise<WorkTicketWorkStatusItem | null> {
    try {
        const params = new URLSearchParams();
        params.set('loc', 'HUR');
        const url = `/api/v2/production/work-ticket/:workTicketKey/status/:action.json?${params.toString()}`
            .replace(':workTicketKey', encodeURIComponent(arg.workTicketKey))
            .replace(':action', encodeURIComponent(arg.action));
        const body = JSON.stringify(arg);
        const res = await fetchJSON<{ status: WorkTicketWorkStatusItem | null }>(url, {method: 'POST', body});
        return res?.status ?? null;
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("postWorkTicketStatus()", err.message);
            return Promise.reject(err);
        }
        console.debug("postWorkTicketStatus()", err);
        return Promise.reject(new Error('Error in postWorkTicketStatus()'));
    }
}

