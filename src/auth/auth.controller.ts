
import { Body, Controller, Post, HttpCode, HttpStatus, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './login.dto';
import type { Request } from 'express'

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() signInDto: LoginDto, @Res() res: Request) {
    const { access_token } = await this.authService.signIn(signInDto.email, signInDto.password);
    res.cookies('access_token', access_token, {
      httpOnly: true,    // sécurise côté JS
      secure: false,     // true en prod HTTPS
      sameSite: 'strict',   // politique SameSite
      maxAge: 1000 * 60 * 15, // 15 minutes
    })
  }
}
