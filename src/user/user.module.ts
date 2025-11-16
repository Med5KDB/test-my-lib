import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import {
  KeycloakUserManagerModule,
  KeycloakUserManagerService,
} from "nest-keycloak-user-manager";

@Module({
  imports: [
    KeycloakUserManagerModule.register({
      baseUrl: process.env.AUTH_SERVER_URL,
      realm: process.env.AUTH_REALM,
      clientId: process.env.AUTH_CLIENT_ID,
      clientSecret: process.env.AUTH_CLIENT_SECRET,
    }),
  ],
  controllers: [UserController],
  providers: [KeycloakUserManagerService],
})
export class UserModule {}
