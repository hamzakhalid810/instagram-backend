import { PostEntity } from 'src/post/entities/post.entity';
import { UserEntity } from 'src/user/entities/user.entity';
import { Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('post_reaction')
export class PostReactionEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => PostEntity, (post) => post.reactions, { onDelete: 'CASCADE' })
  post: PostEntity;

  @ManyToOne(() => UserEntity, (user) => user.reactions, { onDelete: 'CASCADE' })
  user: UserEntity;
}
