import { Controller, UseGuards } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dto/signup.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() signupDTO: SignupDto) {
    return this.authService.signup(signupDTO);
  }

  @Post('login')
  login(@Body() loginDTO: LoginDto) {
    return this.authService.login(loginDTO);
  }
}
