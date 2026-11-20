import { Badge, Card, Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

const BookDetailsCard = ({ book }) => {
	const coverSrc = book.coverId
		? `${process.env.REACT_APP_COVERS_API}/${book.coverId}-L.jpg`
		: "/no-cover.svg";
	return (
		<Container className="app-page">
			<Link to="/" className="back-link">
				<span aria-hidden="true">←</span> Back to books
			</Link>
			<Card className="book-details">
				<Row className="g-0">
					<Col xs={12} md={4} className="book-details__media">
						<img
							className="book-details__cover"
							src={coverSrc}
							alt={book.title}
						/>
					</Col>
					<Col xs={12} md={8}>
						<Card.Body className="book-details__body">
							<h1 className="book-details__title">{book.title}</h1>
							{book.authorId ? (
								<Link
									className="book-details__author-link"
									to={`/author/${book.authorId}`}
								>
									<p className="book-details__author">{book.authorName}</p>
								</Link>
							) : (
								<p className="book-details__author">{book.authorName}</p>
							)}
							<p className="book-details__date">
								Publish Date: {book.publishDate}
							</p>

							<h2 className="book-details__heading">Description</h2>
							<p className="book-details__description">{book.description}</p>

							<h2 className="book-details__heading">Subjects</h2>
							<div className="book-details__subjects">
								{book.subjects.map((subject) => {
									return (
										<Link
											className="book-details__subject-link"
											to={`/?subject=${encodeURIComponent(subject)}`}
											key={subject}
										>
											<Badge bg="" className="subject-tag">
												{subject}
											</Badge>
										</Link>
									);
								})}
							</div>
						</Card.Body>
					</Col>
				</Row>
			</Card>
		</Container>
	);
};

export default BookDetailsCard;
