import { Container } from "react-bootstrap";

const Footer = () => {
	return (
		<footer className="app-footer mt-auto">
			<Container className="app-footer__inner">
				<span className="app-footer__brand">Open Library</span>
				<span className="app-footer__note">
					Data from the{" "}
					<a href="https://openlibrary.org" target="_blank" rel="noreferrer">
						Open Library API
					</a>
				</span>
			</Container>
		</footer>
	);
};

export default Footer;
