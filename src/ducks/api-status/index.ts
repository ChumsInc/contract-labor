import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import type {RootState} from "@/app/configureStore.ts";
import {fetchJSON, SessionStore} from "@chumsinc/ui-utils";
import type {ErrorResponse} from "chums-types";
import {isErrorResponse} from "@/utils/api.ts";
import {localStorageKeys} from "@/app/settings.ts";

export interface ApiStatusState {
    live: boolean;
    status: 'idle' | 'loading' | 'rejected';
}

const apiStatusSlice = createSlice({
    name: 'api-status',
    initialState: {
        live: SessionStore.getItem<boolean>(localStorageKeys.apiStatus, false),
        status: 'idle'
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addAsyncThunk(loadAPIStatus, {
            pending: (state) => {
                state.status = 'loading';
            },
            fulfilled: (state, action) => {
                state.live = action.payload;
                state.status = 'idle';
            },
            rejected: (state) => {
                state.status = 'rejected';
            }
        })
    },
    selectors: {
        selectIsLive: (state) => state.live,
        selectIsBusy: (state) => state.status !== 'idle'
    }
});

export default apiStatusSlice;
export const {selectIsBusy, selectIsLive} = apiStatusSlice.selectors;

export const loadAPIStatus = createAsyncThunk<boolean, void, { state: RootState }>(
    'api-status/load',
    async () => {
        return fetchAPIStatus();
    },
    {
        condition: (_, {getState}) => {
            const state = getState();
            return !selectIsLive(state);
        }
    }
)

interface APIStatusResponse {
    live: boolean;
}

async function fetchAPIStatus() {
    try {
        const res = await fetchJSON<APIStatusResponse | ErrorResponse>('/api/v2/production/about/status.json');
        if (isErrorResponse(res)) {
            return Promise.reject(new Error(res.error));
        }
        SessionStore.setItem(localStorageKeys.apiStatus, res?.live ?? false);
        return res?.live ?? false
    } catch (err: unknown) {
        if (err instanceof Error) {
            console.debug("fetchAPIStatus()", err.message);
            return Promise.reject(err);
        }
        console.debug("fetchAPIStatus()", err);
        return Promise.reject(new Error('Error in fetchAPIStatus()'));
    }
}
