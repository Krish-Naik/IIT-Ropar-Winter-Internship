abstract class Content {
    public readonly title: string;
    public readonly author: string;
    private published: boolean = false;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public publish() {
        this.published = true;
    }

    protected isPublished(): boolean {
        return this.published;
    }

    abstract getType(): string;
}

class Assignment extends Content {
    private dueDate: Date | undefined;
    setDueDate(date: Date, role: string): void {
        if (role !== "instructor") {
            console.log("Only instructors can set the due date.");
            return;
        }
        if(this.isPublished()) {
            console.log("Cannot set due date after publishing.");
            return;
        }
        this.dueDate = date;
    }
    getDueDate(): Date | undefined {
        return this.dueDate;
    }
    getType(): string {
        return "Assignment";
    }
}

// Example usage:
const assignment = new Assignment("Math Homework", "Dr. Smith");
assignment.setDueDate(new Date('2023-12-01'), "student"); // Should log an error
assignment.setDueDate(new Date('2023-12-01'), "instructor"); // Sets due date
console.log(assignment.getDueDate()); // Outputs: 2023-12-01T00:00:00.000Z
assignment.publish();
assignment.setDueDate(new Date('2023-12-15'), "instructor"); // Should log an error