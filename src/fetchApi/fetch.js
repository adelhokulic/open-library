import axios from "axios";

export const books_per_page = 12;

export const fetchHomeBooks = async (page, signal) => {
	const response = await axios.get(
		`${process.env.REACT_APP_OPEN_LIBRARY_API}/subjects/programming.json`,
		{
			params: {
				limit: books_per_page,
				offset: (page - 1) * books_per_page,
			},
			signal,
		},
	);
	return {
		books: response.data.works.map((book) => {
			return {
				id: book.key.replace("/works/", ""),
				title: book.title,
				authors: !book.authors
					? []
					: book.authors.map((author) => {
							return author.name;
						}),
				year: book.first_publish_year,
				coverId: book.cover_id,
			};
		}),
		total: response.data.work_count,
	};
};

export const fetchSearchedBooks = async (
	searchTerm,
	searchBy,
	language,
	page,
	signal,
) => {
	const response = await axios.get(
		`${process.env.REACT_APP_OPEN_LIBRARY_API}/search.json`,
		{
			params: {
				[searchBy]: searchTerm,
				limit: books_per_page,
				language: language !== "" ? language : undefined,
				page: page,
			},
			signal
		},
	);

	return {
		books: response.data.docs.map((book) => {
			return {
				id: book.key.replace("/works/", ""),
				title: book.title,
				authors: book.author_name || [],
				year: book.first_publish_year,
				coverId: book.cover_i,
			};
		}),
		total: response.data.numFound,
	};
};

export const fetchBookDetails = async (id, signal) => {
	const response = await axios.get(
		`${process.env.REACT_APP_OPEN_LIBRARY_API}/works/${id}.json`,
		{ signal },
	);
	const data = response.data;
	let authorName = "Unknown author";
	let authorId = null;
	if (data.authors && data.authors.length > 0) {
		const authorKey = data.authors[0].author.key;
		authorId = authorKey.replace("/authors/", "");
		const author = await axios.get(
			`${process.env.REACT_APP_OPEN_LIBRARY_API}${authorKey}.json`,
			{ signal },
		);
		authorName = author.data.name;
	}

	return {
		title: data.title,
		description: data.description
			? typeof data.description === "string"
				? data.description
				: data.description.value
			: "No description available.",
		authorName: authorName,
		authorId: authorId,
		coverId: data.covers ? data.covers[0] : null,
		subjects: data.subjects || [],
		publishDate: data.first_publish_date || "Unknown publish date.",
	};
};

export const fetchAuthorDetails = async (id, signal) => {
	const response = await axios.get(
		`${process.env.REACT_APP_OPEN_LIBRARY_API}/authors/${id}.json`,
		{ signal },
	);
	const author = response.data;
	const works = await axios.get(
		`${process.env.REACT_APP_OPEN_LIBRARY_API}/authors/${id}/works.json`,
		{
			params: { limit: 12 },
			signal,
		},
	);
	const worksData = works.data;

	return {
		name: author.name,
		bio: author.bio
			? typeof author.bio === "string"
				? author.bio
				: author.bio.value
			: "No biography available.",
		birthDate: author.birth_date || "No information",
		deathDate: author.death_date || "-",
		works: worksData.entries.map((work) => {
			return {
				id: work.key.replace("/works/", ""),
				title: work.title,
				authors: [author.name],
				coverId: work.covers ? work.covers[0] : null,
			};
		}),
	};
};
