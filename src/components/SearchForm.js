import { useState } from "react";
import { Button, Col, Form, Row } from "react-bootstrap";

const SearchForm = ({
	onLoadBooks,
	initialSearchTerm,
	initialSearchBy,
	initialLanguage,
}) => {
	const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
	const [searchBy, setSearchBy] = useState(initialSearchBy);
	const [language, setLanguage] = useState(initialLanguage);
	const handleSubmit = (e) => {
		e.preventDefault();
		onLoadBooks(searchTerm.trim(), searchBy, language);
	};
	return (
		<Form onSubmit={handleSubmit} className="search-form">
			<Row className="g-2 g-lg-3 align-items-end">
				<Col xs={12} lg={6}>
					<Form.Label htmlFor="search-term" className="search-form__label">
						Search
					</Form.Label>
					<Form.Control
						id="search-term"
						size="lg"
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						type="search"
						placeholder="Search books..."
					/>
				</Col>
				<Col xs={6} lg={2}>
					<Form.Label htmlFor="search-by" className="search-form__label">
						Search by
					</Form.Label>
					<Form.Select
						id="search-by"
						size="lg"
						value={searchBy}
						onChange={(e) => setSearchBy(e.target.value)}
					>
						<option value="title">Title</option>
						<option value="author">Author</option>
						<option value="isbn">ISBN</option>
					</Form.Select>
				</Col>
				<Col xs={6} lg={2}>
					<Form.Label htmlFor="search-language" className="search-form__label">
						Language
					</Form.Label>
					<Form.Select
						id="search-language"
						size="lg"
						value={language}
						onChange={(e) => setLanguage(e.target.value)}
					>
						<option value="">All languages</option>
						<option value="eng">English</option>
						<option value="ger">German</option>
						<option value="fre">French</option>
						<option value="spa">Spanish</option>
						<option value="ita">Italian</option>
					</Form.Select>
				</Col>
				<Col xs={12} lg={2}>
					<Button type="submit" variant="primary" size="lg" className="w-100">
						Search
					</Button>
				</Col>
			</Row>
		</Form>
	);
};

export default SearchForm;
