class StudySession {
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
        return this.title.length > 0 && this.duration > 0 && this.subject.length > 0;
    }
}

class Planner {
    private sessions: StudySession[];

    constructor() {
        this.sessions = [];
    }

    addSession(session: StudySession): boolean {
        if (session.validate()) {
            this.sessions.push(session);
            return true;
        }
        return false;
    }

    removeSession(title: string): boolean {
        const index = this.sessions.findIndex(session => session.title === title);
        if (index !== -1) {
            this.sessions.splice(index, 1);
            return true;
        }
        return false;
    }

    listSessions(): StudySession[] {
        return this.sessions;
    }
}

export { Planner, StudySession };