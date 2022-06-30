import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import {
  initializeAuth,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  indexedDBLocalPersistence,
  signInWithRedirect,
  GoogleAuthProvider,
} from 'firebase/auth';
import { initializeApp } from 'firebase/app';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'verbose', 'error', 'warn'],
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors();

  var firebaseConfig = {
    apiKey: process.env.apiKey,
    authDomain: 'fir-auth-dcb9f.firebaseapp.com',
    projectId: process.env.project_id,
    storageBucket: 'fir-auth-dcb9f.appspot.com',
    messagingSenderId: '793102669717',
    appId: process.env.apiApp,
  };
  //initialize Firebase
  initializeApp(firebaseConfig);

  await app.listen(3000);
}
bootstrap();
