class FeedbackBox<T> {
  private feedbacks: T[] = [];

  addFeedback(feedback: T) {
    this.feedbacks.push(feedback);
  }

  getAllFeedback(): T[] {
    return [...this.feedbacks];
  }
}

function getFirstItem<T>(items: T[]): T | undefined {
  return items[0];
}

FeedbackBox<string>;
const stringFeedbackBox = new FeedbackBox<string>();
stringFeedbackBox.addFeedback("Great service!");
stringFeedbackBox.addFeedback("Could be improved.");
console.log("String Feedbacks:", stringFeedbackBox.getAllFeedback());

console.log("First Feedback: ", getFirstItem<string>(stringFeedbackBox.getAllFeedback()));