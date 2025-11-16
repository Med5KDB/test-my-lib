import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { KeycloakUserManagerService } from "nest-keycloak-user-manager";
import { UserModule } from "./user/user.module";
@Module({
  imports: [UserModule],
  controllers: [AppController],
  providers: [AppService, KeycloakUserManagerService],
})
export class AppModule {}
