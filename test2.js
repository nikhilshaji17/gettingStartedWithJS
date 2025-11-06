// "use strict" // This line of code tells Javascript to enforce strict rules.
				// variables have to be declared before being used
				// the "this" keyword does not automatically assume global scope and 
				// a few more other rules are applied.

// var teacher = "Kyle";

// function test() {
// 	// "use strict" 
// 	teacher = "Brian";
// 	topic = "React"; // Since we are in non-strict aka sloppy mode, this topic variable
// 					// gets created automatically in the global scope.
// 	console.log("Welcome");
// }

// test();
// console.log(teacher);
// console.log(topic);
// topic = topic + " v3";
// console.log(topic);
// console.log(typeof(neverDeclared));
// neverDeclared = 1;
// console.log(typeof(neverDeclared));

// var teacher = "Kyle";
// (
// 	function anotherTeacher() {
// 		teacher = "Suzy";
// 		console.log(teacher);
// 	}
// )();

// var teacher = "Kyle";
// (
// 	function anotherTeacher(name) {
// 		teacher = name;
// 		console.log(teacher);
// 	}
// )("Steven");

// console.log(teacher);

// var teacher = "Teacher";
// {
// 	// var teacher = "Steven";
// 	let teacher = "Steven";
// 	console.log(teacher);
// }

// console.log(teacher);

function ask(question) {
	setTimeout(() => {console.log(question)}, 200);
}

ask("What is closure?");