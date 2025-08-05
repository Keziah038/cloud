export class StudySession {
    title: string;
    date: Date;
    duration: number; // in minutes
    subject: string;

    constructor(title: string, date: Date, duration: number, subject: string) {
        this.title = title;
        this.date = date;
        this.duration = duration;
        this.subject = subject;
    }

    validate(): boolean {
        if (!this.title || !this.subject || this.duration <= 0) {
            return false;
        }
        return true;
    }
}