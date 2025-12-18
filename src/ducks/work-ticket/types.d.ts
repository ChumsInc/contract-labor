import type {SortProps} from "@chumsinc/sortable-tables";
import type {WorkTicketStatusGroup, WorkTicketWorkStatusItem} from "chums-types";

export type WorkTicketSortProps = SortProps<WorkTicketWorkStatusItem> | SortProps<WorkTicketStatusGroup>;
export type WorkTicketTableRow = WorkTicketWorkStatusItem & WorkTicketStatusGroup;
