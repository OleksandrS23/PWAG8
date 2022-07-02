import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import * as firebase from 'firebase/app';
import * as admin from 'firebase-admin';
import { getMessaging } from "firebase-admin/messaging";
var serviceAccount = require("../mei2022-ce47426a76b8.json");


async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'verbose', 'error', 'warn'],
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors();

  var firebaseConfig = {
    apiKey: process.env.apiKey,
    authDomain: process.env.authDomain,
    projectId: process.env.project_id,
    storageBucket: process.env.storageBucket,
    messagingSenderId: process.env.messagingSenderId,
    appId: process.env.apiApp,
    credential: admin.credential.cert(serviceAccount)
  };

  firebase.initializeApp(firebaseConfig);
  admin.initializeApp(firebaseConfig);

  await app.listen(3000);
}
bootstrap();
