import type {FallbackProps} from "react-error-boundary";
import Alert from "react-bootstrap/Alert";

export default function ErrorBoundaryFallbackAlert({error, resetErrorBoundary}: FallbackProps) {
    return (
        <Alert color="danger" dismissible onClose={resetErrorBoundary}>
            <strong>Something went wrong!</strong>
            <div className="text-light">
                {!(error instanceof Error) && (
                    <span>Unknown error!</span>
                )}
                {error instanceof Error && (
                    <span>{error.message}</span>
                )}
            </div>
        </Alert>
    )
}
