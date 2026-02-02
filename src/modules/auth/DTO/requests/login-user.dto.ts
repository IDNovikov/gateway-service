export class LoginUserRequest {
  public type: 'email' | 'userName';
  public identifier: string;
  public password: string;
}
