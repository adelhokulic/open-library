import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";

const Navigation = () => {
	return (
		<Navbar sticky="top" data-bs-theme="dark" className="app-navbar">
			<Container>
				<Navbar.Brand as={Link} to="/" className="app-brand">
					<span className="app-brand__mark" aria-hidden="true">
						OL
					</span>
					Open Library
				</Navbar.Brand>
				<Nav>
					<Nav.Link as={Link} to="/" className="app-nav-link">
						Home
					</Nav.Link>
				</Nav>
			</Container>
		</Navbar>
	);
};

export default Navigation;
