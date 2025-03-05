import {
  Controller,
  Get,
  Post,
  Request,
  UploadedFile,
  UseInterceptors,
  UsePipes,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProfilePicValidation } from 'src/common/pipes/profile-pic-validation.pipe';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    console.log('reg:', req.user);
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Post('set-profile-pic')
  @UseInterceptors(FileInterceptor('profilePic'))
  @UsePipes(ProfilePicValidation) // Apply validation pipe here
  async setProfilePic(
    @Request() req,
    @UploadedFile() file: Express.Multer.File,
  ) {
    console.log('req:', req.user);
    const filePath = `/uploads/profilepic/${file.filename}`;
    console.log(filePath);
    return this.userService.setProfile(file);
  }
}
