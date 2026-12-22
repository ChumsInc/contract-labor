import type {SortProps} from "@chumsinc/sortable-tables";
import type {WorkTicketWorkStatusItem} from "chums-types";

export type WorkTicketSortProps = SortProps<WorkTicketWorkStatusItem> | SortProps<WorkTicketStatusRecord>;
export type WorkTicketTableRow = WorkTicketWorkStatusItem & WorkTicketStatusRecord;
