// 

// let myQuestion = {
// 	question: "Is this gonna work?",
// 	ask() {
// 		console.log(this.question);
// 	}
// };

// let yourQuestion = {
// 	question: "Is this gonna work now?",
// 	ask() {
// 		console.log(this.question);
// 	}
// };

// myQuestion.ask(); // Implicit binding, the this keyword refers to the object that called it
// myQuestion.ask.call(myQuestion); // Explicit binding, we pass the exact object
// myQuestion.ask.call(yourQuestion);

function Workshop(teacher) {
	this.teacher = teacher;
};

Workshop.prototype.ask = function() {
	console.log(this.teacher + ", isn't this difficult?");
};

let js = new Workshop("Kyle");
let react = new Workshop("Brian");

js.ask();
react.ask();