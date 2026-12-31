import { app } from '@liturgo/backend';
import { initializeApp } from 'firebase-admin/app';
import { onRequest, type HttpsFunction } from 'firebase-functions/v2/https';

initializeApp();

export const api: HttpsFunction = onRequest(
  {
    memory: '256MiB',
    timeoutSeconds: 60,
    maxInstances: 10,
  },
  app,
);
