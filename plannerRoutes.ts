import { Router } from 'express';
import Planner from '../components/Planner';
import { StudySessionData } from '../types';

const router = Router();
const planner = new Planner();

export function setPlannerRoutes(app) {
    app.use('/api/planner', router);

    router.post('/sessions', (req, res) => {
        const sessionData: StudySessionData = req.body;
        const session = planner.addSession(sessionData);
        res.status(201).json(session);
    });

    router.delete('/sessions/:id', (req, res) => {
        const { id } = req.params;
        planner.removeSession(id);
        res.status(204).send();
    });

    router.get('/sessions', (req, res) => {
        const sessions = planner.listSessions();
        res.status(200).json(sessions);
    });
}