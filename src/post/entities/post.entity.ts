import { UserEntity } from 'src/user/entities/user.entity';
import { PostMediaEntity } from 'src/post-media/entities/post.media.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { PostReactionEntity } from 'src/post-reaction/entities/post.reaction.entity';
import { PostCommentEntity } from 'src/post-comment/entities/post.comment.entity';

@Entity('post')
export class PostEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'text', nullable: true })
  content?: string;

  @ManyToOne(() => UserEntity, (user) => user.posts, { onDelete: 'CASCADE' })
  user: UserEntity;

  @OneToMany(() => PostMediaEntity, (media) => media.post, { cascade: true })
  media: PostMediaEntity[];

  @OneToMany(() => PostReactionEntity, (reaction) => reaction.post, {
    onDelete: 'CASCADE',
  })
  reactions: PostReactionEntity[];

  @OneToMany(() => PostCommentEntity, (Comment) => Comment.post, {
    onDelete: 'CASCADE',
  })
  comments: PostCommentEntity[];

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    update: false,
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
    onUpdate: 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt?: Date;
}
