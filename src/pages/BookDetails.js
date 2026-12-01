import { useEffect, useState } from "react";
import { Alert, Container } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { fetchBookDetails } from "../fetchApi/fetch";
import Loader from "../components/Loader";
import BookDetailsCard from "../components/BookDetailsCard";
import axios from "axios";

const BookDetails = () => {
	const params = useParams();

	const [book, setBook] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		const controller = new AbortController();
		const loadBook = async () => {
			try {
				setErrorMessage("");
				const data = await fetchBookDetails(params.id, controller.signal);
				setBook(data);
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
		loadBook();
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

	return <BookDetailsCard book={book} />;
};

export default BookDetails;
