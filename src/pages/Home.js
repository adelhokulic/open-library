import { useEffect, useState } from "react";
import {
	books_per_page,
	fetchHomeBooks,
	fetchSearchedBooks,
} from "../fetchApi/fetch";
import BookList from "../components/BookList";
import { Alert, Button, Container } from "react-bootstrap";
import SearchForm from "../components/SearchForm";
import Loader from "../components/Loader";
import { useSearchParams } from "react-router-dom";
import axios from "axios";

const Home = () => {
	const [searchParams, setSearchParams] = useSearchParams();

	const [books, setBooks] = useState([]);
	const [isBooksLoading, setIsBooksLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");
	const [totalBooks, setTotalBooks] = useState(0);

	const subject = searchParams.get("subject") || null;
	const query = searchParams.get("q") || "";
	const searchBy = searchParams.get("by") || "title";
	const language = searchParams.get("lang") || "";
	const page = Number(searchParams.get("page")) || 1;

	useEffect(() => {
		const controller = new AbortController();

		const loadInitialBooks = async () => {
			setIsBooksLoading(true);
			try {
				setErrorMessage("");
				let data;
				if (subject) {
					data = await fetchSearchedBooks(
						subject,
						"subject",
						"",
						page,
						controller.signal,
					);
				} else if (query) {
					data = await fetchSearchedBooks(
						query,
						searchBy,
						language,
						page,
						controller.signal,
					);
				} else {
					data = await fetchHomeBooks(page, controller.signal);
				}
				setBooks(data.books);
				setTotalBooks(data.total);
			} catch (error) {
				if (axios.isCancel(error)) {
					return;
				}
				setErrorMessage("Something went wrong. Please try again.");
			} finally {
				if (controller.signal.aborted) {
					return;
				}
				setIsBooksLoading(false);
			}
		};
		loadInitialBooks();
		return () => controller.abort();
	}, [subject, query, searchBy, language, page]);

	const handleSearch = (searchTerm, searchBy, language) => {
		if (searchTerm === "") {
			setSearchParams({});
			return;
		}
		setSearchParams({ q: searchTerm, by: searchBy, lang: language });
	};

	const changePage = (nextPage) => {
		const nextParams = new URLSearchParams(searchParams);
		nextParams.set("page", nextPage);
		setSearchParams(nextParams);
	};

	return (
		<>
			<section className="hero">
				<Container className="hero__inner">
					<p className="hero__eyebrow">Open Library</p>
					<h1 className="hero__title">
						Find your next <span>book</span>
					</h1>
					<p className="hero__text">
						Search millions of titles by title, author or ISBN and filter the
						results by language.
					</p>
				</Container>
			</section>

			<Container className="home-content">
				<div className="search-card">
					<SearchForm
						key={searchParams.toString()}
						initialSearchTerm={query}
						initialSearchBy={searchBy}
						initialLanguage={language}
						onLoadBooks={handleSearch}
					/>
				</div>

				<div className="results">
					{errorMessage && (
						<Alert variant="danger" className="app-alert">
							{errorMessage}
						</Alert>
					)}
					{isBooksLoading ? (
						<Loader />
					) : books.length === 0 && !errorMessage ? (
						<p className="empty-message">No books found.</p>
					) : (
						<BookList books={books} />
					)}
					{!isBooksLoading && books.length > 0 && (
						<div className="pagination-controls">
							<Button
								variant="outline-primary"
								className="pagination-controls__button"
								disabled={page === 1}
								onClick={() => changePage(page - 1)}
							>
								<span aria-hidden="true">←</span> Previous
							</Button>
							<Button
								variant="primary"
								className="pagination-controls__button"
								disabled={page >= Math.ceil(totalBooks / books_per_page)}
								onClick={() => changePage(page + 1)}
							>
								Next <span aria-hidden="true">→</span>
							</Button>
						</div>
					)}
				</div>
			</Container>
		</>
	);
};

export default Home;
