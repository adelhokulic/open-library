import axios from "axios";
import {
	fetchAuthorDetails,
	fetchBookDetails,
	fetchHomeBooks,
	fetchSearchedBooks,
} from "./fetch";

jest.mock("axios");

test("fetchHomeBooks maps subject works and handles missing authors", async () => {
	axios.get.mockResolvedValue({
		data: {
			work_count: 2,
			works: [
				{
					key: "/works/W1",
					title: "Book One",
					authors: [{ name: "Ana" }],
					first_publish_year: 2001,
					cover_id: 11,
				},
				{ key: "/works/W2", title: "Book Two" },
			],
		},
	});

	const result = await fetchHomeBooks(2);

	expect(axios.get.mock.calls[0][1].params).toEqual({ limit: 12, offset: 12 });
	expect(result).toEqual({
		books: [
			{ id: "W1", title: "Book One", authors: ["Ana"], year: 2001, coverId: 11 },
			{
				id: "W2",
				title: "Book Two",
				authors: [],
				year: undefined,
				coverId: undefined,
			},
		],
		total: 2,
	});
});

test("fetchSearchedBooks sends the chosen field and maps results", async () => {
	axios.get.mockResolvedValue({
		data: {
			numFound: 1,
			docs: [{ key: "/works/W3", title: "Dune", cover_i: 22 }],
		},
	});

	const result = await fetchSearchedBooks("dune", "title", "", 1);

	expect(axios.get.mock.calls[0][1].params).toEqual({
		title: "dune",
		limit: 12,
		language: undefined,
		page: 1,
	});
	expect(result.books[0]).toEqual({
		id: "W3",
		title: "Dune",
		authors: [],
		year: undefined,
		coverId: 22,
	});
	expect(result.total).toBe(1);
});

test("fetchBookDetails reads an object description and the author name", async () => {
	axios.get
		.mockResolvedValueOnce({
			data: {
				title: "Dune",
				description: { type: "/type/text", value: "Desert planet" },
				authors: [{ author: { key: "/authors/A1" } }],
			},
		})
		.mockResolvedValueOnce({ data: { name: "Frank Herbert" } });

	const book = await fetchBookDetails("W3");

	expect(book.description).toBe("Desert planet");
	expect(book.authorName).toBe("Frank Herbert");
	expect(book.authorId).toBe("A1");
	expect(book.coverId).toBeNull();
	expect(book.subjects).toEqual([]);
});

test("fetchAuthorDetails reads a text bio and maps works", async () => {
	axios.get
		.mockResolvedValueOnce({ data: { name: "Ana", bio: "Short bio" } })
		.mockResolvedValueOnce({
			data: { entries: [{ key: "/works/W5", title: "Work", covers: [33] }] },
		});

	const author = await fetchAuthorDetails("A2");

	expect(author.bio).toBe("Short bio");
	expect(author.works).toEqual([
		{ id: "W5", title: "Work", authors: ["Ana"], coverId: 33 },
	]);
});
