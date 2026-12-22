import {NavLink, useLocation} from "react-router";
import {Nav} from "react-bootstrap";

export default function AppNav() {
    const location = useLocation();

    return (
        <Nav variant="pills" accessKey={location.pathname} className="mb-3">
            <Nav.Item>
                <Nav.Link as={NavLink} to="/entry" eventKey="/entry">
                    <span className="bi-card-checklist me-1" aria-hidden="true"/> Issue/Receive
                </Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link as={NavLink} to="/search" eventKey="/search">
                    <span className="bi-search me-1" aria-hidden={true}/> Search
                </Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link as={NavLink} to="/vendors" eventKey="/vendors">
                    <span className="bi-card-checklist me-1" aria-hidden="true"/> Vendors
                </Nav.Link>
            </Nav.Item>
        </Nav>
    )
}
