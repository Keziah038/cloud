export interface StudySessionData {
    title: string;
    date: Date;
    duration: number; // duration in minutes
    subject: string;
}

export interface PlannerState {
    sessions: StudySessionData[];
    currentSession?: StudySessionData;
}