import { PostEntity } from 'src/post/entities/post.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity('post_media')
export class PostMediaEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar' })
  mediaUrl: string;

  @ManyToOne(() => PostEntity, (post) => post.media, { onDelete: 'CASCADE' })
  post: PostEntity;
}
