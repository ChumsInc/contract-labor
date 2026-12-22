import {fetchJSON} from "@chumsinc/ui-utils";
import type {CLVendor} from "chums-types";

export async function fetchVendors(): Promise<CLVendor[]> {
    try {
        const url = '/api/v2/production/contract-labor/vendors.json';
        const res = await fetchJSON<{ vendors: CLVendor[] }>(url, {cache: 'no-cache'});
        return res?.vendors ?? [];
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchVendors()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchVendors()", err);
        return Promise.reject(new Error('Error in fetchVendors()'));
    }
}

export async function postVendor(arg: Pick<CLVendor,'id'|'VendorNo'|'VendorNameOverride'|'active'>): Promise<CLVendor|null> {
    try {
        const url = arg.id
            ? '/api/v2/production/contract-labor/vendors/:id.json'
                .replace(':id', encodeURIComponent(arg.id))
            : '/api/v2/production/contract-labor/vendors.json';
        const method = arg.id ? 'PUT' : 'POST';
        const res = await fetchJSON<{ vendor: CLVendor }>(url, {method, body: JSON.stringify(arg)});
        return res?.vendor ?? null;
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("postVendor()", err.message);
            return Promise.reject(err);
        }
        console.debug("postVendor()", err);
        return Promise.reject(new Error('Error in postVendor()'));
    }
}

