class Bookshelf {
	constructor() {
		this.favoriteBooks = [];
	}

	// TODO: define methods `addFavoriteBook(..)`
	addFavoriteBook(bookName) {
		if (!bookName.includes("Great")) {
			this.favoriteBooks.push(bookName);
		}
	}

	// and `printFavoriteBooks()`
	printFavoriteBooks() {
		console.log(`Favorite Books: ${String(this.favoriteBooks.length)}`);
		for (let bookName of this.favoriteBooks) {
			bookName = String(bookName);
			console.log(bookName);
		}
	}
}

function loadBooks(bookshelf) {
	// TODO: call fakeAjax( .. );
	fakeAjax(BOOK_API, function (books) {
		for (let book of books) {
			bookshelf.addFavoriteBook(book);
		}
		shelfOne.printFavoriteBooks();
	});
}

var BOOK_API = "https://some.url/api";


// ***********************

// NOTE: don't modify this function at all
function fakeAjax(url,cb) {
	setTimeout(function fakeLoadingDelay(){
		cb([
			"A Song of Ice and Fire",
			"The Great Gatsby",
			"Crime & Punishment",
			"Great Expectations",
			"You Don't Know JS"
		]);
	},500);
}

let shelfOne = new Bookshelf();
// let shelfTwo = new Bookshelf();

// shelfOne.addFavoriteBook("Atlas Shrugged");
// shelfOne.addFavoriteBook("The Fountainhead");

// shelfTwo.addFavoriteBook("one");
// shelfTwo.addFavoriteBook("two");

// shelfOne.printFavoriteBooks();
// shelfTwo.printFavoriteBooks();

loadBooks(shelfOne);
// loadBooks(shelfTwo);