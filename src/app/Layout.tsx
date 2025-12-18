import {useEffect} from 'react';
import {Outlet} from "react-router";
import styled from "@emotion/styled";
import AppNav from "./AppNav";
import {useAppDispatch} from "./configureStore";
import {loadVendors} from "@/ducks/vendors/actions";
import AlertList from "../components/alerts/AlertList";
import {loadTemplates} from "@/ducks/templates/actions";
import {getMaxDueDays} from "@/ducks/issue-entry/actions";

const AppContent = styled.div`
    margin-top: 0.5rem;
`

export default function Layout() {
    const dispatch = useAppDispatch();
    useEffect(() => {
        dispatch(loadVendors());
        dispatch(loadTemplates());
        dispatch(getMaxDueDays());
    }, []);

    return (
        <div>
            <AppNav />
            <AlertList />
            <AppContent>
                <Outlet/>
            </AppContent>
        </div>
    )
}
