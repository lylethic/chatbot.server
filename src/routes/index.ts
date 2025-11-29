import { Router } from 'express';
import userRoutes from './user';
import reminderRoutes from './reminder';
import eventRoutes from './event';
import conversationRoutes from './conversation';
import automationRoutes from './automation';
import knowledgeRoutes from './knowledge';
import userPreferenceRoutes from './userPreference';
import userContextRoutes from './userContext';
import automationExecutionRoutes from './automationExecution';
import appIntegrationRoutes from './appIntegration';
import analyticsRoutes from './analytics';
import systemLogRoutes from './systemLog';
import authRoutes from './auth';
import notificationRoutes from './notification';
import roleRoutes from './role';

const router = Router();

router.use('/users', userRoutes);
router.use('/reminders', reminderRoutes);
router.use('/events', eventRoutes);
router.use('/conversations', conversationRoutes);
router.use('/automations', automationRoutes);
router.use('/knowledge', knowledgeRoutes);
router.use('/user-preferences', userPreferenceRoutes);
router.use('/user-contexts', userContextRoutes);
router.use('/automation-executions', automationExecutionRoutes);
router.use('/app-integrations', appIntegrationRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/system-logs', systemLogRoutes);
router.use('/notifications', notificationRoutes);
router.use('/auth', authRoutes);
router.use('/roles', roleRoutes);

export default router;
