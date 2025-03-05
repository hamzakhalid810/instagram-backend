import { AccountType } from 'src/common/enums/account.type.enum';
import { PostCommentEntity } from 'src/post-comment/entities/post.comment.entity';
import { PostReactionEntity } from 'src/post-reaction/entities/post.reaction.entity';
import { PostEntity } from 'src/post/entities/post.entity';
import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('user')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', unique: true, length: 100 })
  email: string;

  @Column({ type: 'varchar', length: '255' })
  firstName: string;

  @Column({ type: 'varchar', length: '255', nullable: true })
  lastName: string;

  @Column({ type: 'varchar', unique: true, length: 50 })
  username: string;

  @Column({ type: 'varchar', unique: true, length: 15, nullable: true })
  mobileNumber: string;

  @Column({ type: 'enum', enum: AccountType, default: AccountType.PUBLIC })
  accountType: AccountType;

  @Column({ type: 'varchar', nullable: true, default: null })
  profilePic?: string;

  @Column({ type: 'varchar' })
  password: string;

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

  // Relationships
  @OneToMany(() => PostEntity, (post) => post.user, { cascade: true })
  posts: PostEntity[];

  @OneToMany(() => PostReactionEntity, (reaction) => reaction.user, {
    cascade: true,
  })
  reactions: PostReactionEntity[];

  @OneToMany(() => PostCommentEntity, (comment) => comment.user, {
    cascade: true,
  })
  comments: PostCommentEntity[];

  @ManyToMany(() => UserEntity, (user) => user.following)
  @JoinTable()
  followers: UserEntity[];

  @ManyToMany(() => UserEntity, (user) => user.followers)
  following: UserEntity[];
}
