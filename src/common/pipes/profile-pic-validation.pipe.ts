import {
  ArgumentMetadata,
  HttpException,
  HttpStatus,
  Injectable,
  PipeTransform,
} from '@nestjs/common';

@Injectable()
export class ProfilePicValidation implements PipeTransform {
  transform(value: Express.Multer.File, metadata: ArgumentMetadata) {
    console.log('Value:', value);
    const oneMb = 1 * 1024 * 1024;
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png'];

    if (!value) {
      throw new HttpException('No file uploaded.', HttpStatus.BAD_REQUEST);
    }

    if (!allowedMimeTypes.includes(value.mimetype)) {
      throw new HttpException(
        'Invalid file type. Only .jpg, .jpeg, and .png are allowed.',
        HttpStatus.BAD_REQUEST,
      );
    }

    if (value.size > oneMb) {
      throw new HttpException(
        'File size exceeds 1MB limit.',
        HttpStatus.BAD_REQUEST,
      );
    }

    return value;
  }
}
