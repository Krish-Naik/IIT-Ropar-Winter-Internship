const answers: { [key: number]: any } = {};
function recordAnwer(questionID: number, answer: any): void {
    answers[questionID] = answer;
}

recordAnwer(1, "Yes");
recordAnwer(2, 42);
recordAnwer(3, ["apple", "banana", "cherry"]);

console.log(answers);