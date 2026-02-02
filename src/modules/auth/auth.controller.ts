import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { LoginUserRequest } from './DTO';

@Controller('auth')
export class AuthController {
  @Post('login')
  @HttpCode(HttpStatus.OK)
  public async verifyUser(@Body() dto: LoginUserRequest) {
    console.log(dto);
    return { ok: true };
  }
}
