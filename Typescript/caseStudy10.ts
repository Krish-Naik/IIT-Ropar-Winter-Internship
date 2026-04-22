function checkSign(num: number): void {
    if (num > 0) {
        console.log("Positive");
    } else {
        console.log("Not Positive");
    }
}

function evenOrOdd(num: number): void {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }   
}

function getGrade(score: number): string {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

function provideFeedback(grade: string): void {
    switch (grade) {
        case "A":
            console.log("Excellent work!");
            break;
        case "B":
            console.log("Good job!");
            break;
        case "C":
            console.log("Needs improvement.");
            break;
        case "D":
            console.log("You Passed.");
            break;
        case "F":
            console.log("Failed. Better luck next time.");
            break;
        default:
            console.log("Invalid grade.");
    }
}

checkSign(10);
evenOrOdd(7);
const grade = getGrade(85);
provideFeedback(grade);
