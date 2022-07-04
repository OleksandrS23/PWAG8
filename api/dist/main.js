"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const firebase = require("firebase/app");
const admin = require("firebase-admin");
var serviceAccount = require("../serviceAccount.json");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        logger: ['log', 'verbose', 'error', 'warn'],
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Cykel API.')
        .setDescription('The Cykel API Description.')
        .setVersion('1.0')
        .addTag('areas')
        .addTag('auth')
        .addTag('positions')
        .addTag('routes')
        .addTag('users')
        .addTag('vehicleType')
        .addTag('vehicles')
        .addTag('wallets')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api', app, document);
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
    await app.listen(3001);
}
bootstrap();
//# sourceMappingURL=main.js.map