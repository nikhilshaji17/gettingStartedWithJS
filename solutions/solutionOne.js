function addFavoriteBook(bookName) {
	let unwantedTitle = "GREAT";
	let upperCaseTitle = bookName.toUpperCase();

	if (!upperCaseTitle.includes(unwantedTitle)) {
		favoriteBooks.push(bookName);
	}
}

function printFavoriteBooks() {
	console.log(`Favorite Books: ${favoriteBooks.length}`);
	for (let book of favoriteBooks) {
		console.log(book);
	}
}

var favoriteBooks = [];

addFavoriteBook("A Song of Ice and Fire");
addFavoriteBook("The Great Gatsby");
addFavoriteBook("Crime & Punishment");
addFavoriteBook("Great Expectations");
addFavoriteBook("You Don't Know JS");

printFavoriteBooks();