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
	const [currentPage, setCurrentPage] = useState(1);
	const [totalBooks, setTotalBooks] = useState(0);
	const [lastSearch, setLastSearch] = useState({
		searchTerm: "",
		searchBy: "title",
		language: "",
	});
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
					data = await fetchSearchedBooks(subject, "subject", "", page, controller.signal);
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

	const loadBooks = async (searchTerm, searchBy, language, pageToLoad = 1) => {
		setIsBooksLoading(true);
		setErrorMessage("");
		try {
			const data =
				searchTerm === ""
					? await fetchHomeBooks(pageToLoad)
					: await fetchSearchedBooks(
							searchTerm,
							searchBy,
							language,
							pageToLoad,
						);
			setBooks(data.books);
			setTotalBooks(data.total);
			setCurrentPage(pageToLoad);
			setLastSearch({
				searchTerm: searchTerm,
				searchBy: searchBy,
				language: language,
			});
		} catch (error) {
			setErrorMessage("Something went wrong. Please try again.");
		} finally {
			setIsBooksLoading(false);
		}
	};

	const changePage = (nextPage) => {
		loadBooks(
			lastSearch.searchTerm,
			lastSearch.searchBy,
			lastSearch.language,
			nextPage,
		);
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
					<SearchForm onLoadBooks={loadBooks} />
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
								disabled={currentPage === 1}
								onClick={() => changePage(currentPage - 1)}
							>
								<span aria-hidden="true">←</span> Previous
							</Button>
							<Button
								variant="primary"
								className="pagination-controls__button"
								disabled={currentPage >= Math.ceil(totalBooks / books_per_page)}
								onClick={() => changePage(currentPage + 1)}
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
