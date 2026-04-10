import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.model';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UserService {
  private users: User[] = [
    { id: 1, name: '김철수', email: 'chulsoo@example.com' },
    { id: 2, name: '이영희', email: 'younghee@example.com' },
  ];
  private nextId = 3;

  findAll(): User[] {
    return this.users;
  }

  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException(`User ${id} not found`);
    return user;
  }

  create(input: CreateUserInput): User {
    const user: User = { id: this.nextId++, ...input };
    this.users.push(user);
    return user;
  }

  update(input: UpdateUserInput): User {
    const user = this.findOne(input.id);
    if (input.name) user.name = input.name;
    if (input.email) user.email = input.email;
    return user;
  }

  remove(id: number): boolean {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException(`User ${id} not found`);
    this.users.splice(index, 1);
    return true;
  }
}
