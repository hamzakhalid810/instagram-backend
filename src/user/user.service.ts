import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  async setProfile(file: Express.Multer.File) {
    console.log('Settt');
  }
}
