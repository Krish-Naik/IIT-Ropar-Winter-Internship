import express from 'express';
import { startBaking, getBakingStatus } from './baking.controller';

const app = express();

app.use(express.json());

app.post('/baking/start', startBaking);
app.get('/baking/status/:id', getBakingStatus);

export default app;
