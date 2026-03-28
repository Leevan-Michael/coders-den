import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import passport from 'passport';

import authRoutes from './routes/auth.routes.js';
import problemsRoutes from './routes/problems.routes.js';
import submissionsRoutes from './routes/submissions.routes.js';
import profileRoutes from './routes/profile.routes.js';
import monitorRoutes from './routes/monitor.routes.js';

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors({ 
    origin: function (origin, callback) {
        if (!origin || /^http:\/\/localhost:\d+$/.test(origin)) {
            callback(null, true);
        } else {
            callback(null, process.env.FRONTEND_URL || '*');
        }
    },
    credentials: true
}));
app.use(express.json());
app.use(morgan('dev'));
app.use(passport.initialize());

app.use('/auth', authRoutes);
app.use('/problems', problemsRoutes);
app.use('/submissions', submissionsRoutes);
app.use('/profile', profileRoutes);
app.use('/monitor', monitorRoutes);

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default app;