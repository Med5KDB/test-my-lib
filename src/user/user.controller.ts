import { Controller, Get, Post, Body } from "@nestjs/common";
import { KeycloakUserManagerService } from "nest-keycloak-user-manager";
import { UserCreateInput } from "src/dto/user.dto";

@Controller("user")
export class UserController {
  constructor(
    private readonly keycloakUserManagerService: KeycloakUserManagerService
  ) {}

  @Post()
  create(@Body() data: UserCreateInput) {
    return this.keycloakUserManagerService.createUser(data);
  }

  @Get()
  findAll() {
    return this.keycloakUserManagerService.findManyUsers();
  }

  // @Get(":id")
  // findOne(@Param("id") id: string) {
  //   return this.userService.findOne(+id);
  // }

  // @Patch(":id")
  // update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.userService.update(+id, updateUserDto);
  // }

  // @Delete(":id")
  // remove(@Param("id") id: string) {
  //   return this.userService.remove(+id);
  // }
}
