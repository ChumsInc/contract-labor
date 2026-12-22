import {type InputHTMLAttributes, useId} from 'react';
import {useAppSelector} from "@/app/configureStore";
import {selectCurrentIssueHeader} from "@/ducks/issue-entry/issueEntrySlice";
import InputGroup from "react-bootstrap/InputGroup";
import FormControl, {type FormControlProps} from "react-bootstrap/FormControl";

export interface IssueTemplateProps extends InputHTMLAttributes<HTMLInputElement> {
    inputProps?: Omit<FormControlProps, 'value' | 'onChange'>;
}

export default function IssueTemplate({inputProps}: IssueTemplateProps) {
    const _id = useId();
    const current = useAppSelector(selectCurrentIssueHeader);

    return (
        <InputGroup className="mb-1" size="sm">
            <InputGroup.Text as="label" htmlFor={_id}>Template</InputGroup.Text>
            <FormControl type="text" readOnly disabled {...inputProps} id={_id} value={current.TemplateNo ?? ''}/>
        </InputGroup>
    )
}
