import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { User, UserRole } from '../entities/user.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto, user: User): Promise<Post> {
    const post = this.postRepository.create({
      ...createPostDto,
      author: user,
    });
    return this.postRepository.save(post);
  }

  async findAll(query: { published?: boolean }): Promise<Post[]> {
    const where = query.published !== undefined ? { published: query.published } : {};
    return this.postRepository.find({
      where,
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postRepository.findOne({
      where: { id },
      relations: ['author'],
    });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto, user: User): Promise<Post> {
    const post = await this.findOne(id);
    if (post.author.id !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only edit your own posts');
    }
    Object.assign(post, updatePostDto);
    return this.postRepository.save(post);
  }

  async remove(id: number, user: User): Promise<void> {
    const post = await this.findOne(id);
    if (post.author.id !== user.id && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only delete your own posts');
    }
    await this.postRepository.remove(post);
  }

  async publish(id: number, user: User): Promise<Post> {
    if (user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('Only admins can publish/unpublish posts');
    }
    const post = await this.findOne(id);
    post.published = true;
    return this.postRepository.save(post);
  }

  async unpublish(id: number, user: User): Promise<Post> {
    if (user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('Only admins can publish/unpublish posts');
    }
    const post = await this.findOne(id);
    post.published = false;
    return this.postRepository.save(post);
  }
}