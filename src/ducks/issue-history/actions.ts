import {createAsyncThunk} from "@reduxjs/toolkit";
import type {CLIssue, CLIssueSearchParams} from "chums-types";
import {type RootState} from "@/app/configureStore";
import {fetchIssueSearch} from "@/ducks/issue-history/api";
import {selectHistoryLoading} from "@/ducks/issue-history/index";

export const loadHistory = createAsyncThunk<CLIssue[], CLIssueSearchParams, { state: RootState }>(
    'issueHistory/load',
    async (arg) => {
        return await fetchIssueSearch(arg);
    },
    {
        condition: (_, {getState}) => {
            const state = getState();
            return !selectHistoryLoading(state);
        }
    }
)
