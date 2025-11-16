export class User {
  readonly id: string;
  firstName: string;
  lastName: string;
  username: string;
  email?: string;
}

export class UserCreateInput {
  firstName: string;
  lastName: string;
  username: string;
  email?: string;
  password: string;
}
