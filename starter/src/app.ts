import express from 'express';
import cookieParser from 'cookie-parser';
import authRouter from './routes/auth.routes';
import ownerRouter from './routes/owner.routes';
import unitRouter from './routes/unit.routes';
import feeRouter from './routes/fee.routes';
import maintenanceRouter from './routes/maintenance.routes';
import { errorHandler } from './middlewares/errorHandler';
import { notFound } from './middlewares/notFound';

export const app = express();

app.use(express.json());
app.use(cookieParser());

// Rutas de autenticación
app.use('/api/v1/auth', authRouter);

// Rutas del dominio: Administración de Edificios
app.use('/api/v1/owners', ownerRouter);
app.use('/api/v1/units', unitRouter);
app.use('/api/v1/fees', feeRouter);
app.use('/api/v1/maintenance', maintenanceRouter);

// Middlewares de errores (siempre al final)
app.use(notFound);
app.use(errorHandler);
