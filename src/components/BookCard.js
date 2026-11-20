import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const BookCard = ({ book }) => {
	const coverSrc = book.coverId
		? `${process.env.REACT_APP_COVERS_API}/${book.coverId}-M.jpg`
		: "/no-cover.svg";
	return (
		<Link className="book-card-link" to={`/book/${book.id}`}>
			<Card className="book-card h-100">
				<div className="book-card__media">
					<Card.Img
						variant="top"
						className="book-card__cover"
						src={coverSrc}
						alt={book.title}
						loading="lazy"
					/>
				</div>
				<Card.Body className="book-card__body">
					<Card.Title as="h3" className="book-card__title">
						{book.title}
					</Card.Title>
					<Card.Text className="book-card__authors">
						{book.authors.join(", ")}
					</Card.Text>
					{book.year && (
						<Card.Text className="book-card__year">
							First edition: {book.year}
						</Card.Text>
					)}
				</Card.Body>
			</Card>
		</Link>
	);
};

export default BookCard;
