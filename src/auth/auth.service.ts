import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from 'src/user/entities/user.entity';
import { Repository } from 'typeorm';
import { SignupDto } from './dto/signup.dto';
import * as bcrypt from 'bcrypt';
import * as JWT from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
    private jwtService: JwtService,
  ) {}

  async signup(signupDTO: SignupDto) {
    console.log('SignUp DTO Received:', signupDTO);

    const existinUser = await this.userRepo.findOneBy({
      email: signupDTO.email,
    });
    if (existinUser) {
      throw new HttpException(
        `User with Email: ${existinUser.email} already exists. Try Logging In`,
        HttpStatus.CONFLICT,
      );
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(signupDTO.password, salt);

    const newUser = this.userRepo.create({
      ...signupDTO,
      password: hashedPassword,
    });

    const savedUser = await this.userRepo.save(newUser);
    console.log(savedUser);
    if (!savedUser) {
      throw new HttpException(
        'SignUp Failed, Please try Again',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const payload = { id: savedUser.id, email: savedUser.email };
    const token = this.jwtService.sign(payload);

    return {
      message: 'Sign Up Successful',
      user: payload,
      token,
    };
  }

  async login(loginDTO: LoginDto): Promise<{ accesToken: string }> {
    const existingUser = await this.userRepo.findOneBy({
      email: loginDTO.email,
    });

    if (!existingUser) {
      throw new HttpException(
        'User with this email does not exists. Try Signing Up!',
        HttpStatus.NOT_FOUND,
      );
    }

    const isMatch = bcrypt.compare(loginDTO.password, existingUser.password);
    if (!isMatch) {
      throw new HttpException('Password is Incorrect', HttpStatus.UNAUTHORIZED);
    }

    const payload = { id: existingUser.id, email: existingUser.email };
    const accesToken = this.jwtService.sign(payload);

    return {
      accesToken,
    };
  }
}
