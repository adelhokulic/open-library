import { Link, useParams } from "react-router-dom";
import BookList from "../components/BookList";
import { useEffect, useState } from "react";
import { fetchAuthorDetails } from "../fetchApi/fetch";
import { Alert, Container } from "react-bootstrap";
import Loader from "../components/Loader";
import axios from "axios";

const AuthorDetails = () => {
	const params = useParams();

	const [author, setAuthor] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		const controller = new AbortController();

		const loadAuthorData = async () => {
			try {
				setErrorMessage("");
				setIsLoading(true);
				const data = await fetchAuthorDetails(params.id, controller.signal);
				setAuthor(data);
			} catch (error) {
				if (axios.isCancel(error)) {
					return;
				}
				setErrorMessage("Something went wrong. Please try again.");
			} finally {
				if (controller.signal.aborted) {
					return;
				}
				setIsLoading(false);
			}
		};
		loadAuthorData();
		return () => controller.abort();
	}, [params.id]);

	if (isLoading) return <Loader />;
	if (errorMessage)
		return (
			<Container className="app-page">
				<Alert variant="danger" className="app-alert">
					{errorMessage}
				</Alert>
			</Container>
		);
	return (
		<Container className="app-page">
			<Link to="/" className="back-link">
				<span aria-hidden="true">←</span> Back to books
			</Link>
			<section className="author-details">
				<h1 className="author-details__name">{author.name}</h1>
				<div className="author-details__dates">
					<span>Born: {author.birthDate}</span>
					<span>Died: {author.deathDate}</span>
				</div>
				<p className="author-details__bio">{author.bio}</p>
			</section>

			<h2 className="section-heading">Works</h2>
			<BookList books={author.works} />
		</Container>
	);
};

export default AuthorDetails;
