import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PostModule } from './post/post.module';
import { PostMediaModule } from './post-media/post-media.module';
import { PostReactionModule } from './post-reaction/post-reaction.module';
import { PostCommentModule } from './post-comment/post-comment.module';

@Module({
  imports: [AuthModule, UserModule, PostModule, PostMediaModule, PostReactionModule, PostCommentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
