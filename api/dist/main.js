"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const firebase = require("firebase/app");
const admin = require("firebase-admin");
var serviceAccount = require("../mei2022-ce47426a76b8.json");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        logger: ['log', 'verbose', 'error', 'warn'],
    });
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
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
//# sourceMappingURL=main.js.map