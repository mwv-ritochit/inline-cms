import { Document, Types } from "mongoose";

enum RoleTypes {
    ADMIN = "admin",
    USER = "user",
}

type UserDto = {
    name: string;
    email: string;
    password: string;
    role: RoleTypes;
    loginAttempts: number;
    lockUntil: Date | null;
    isBanned: boolean;
}

type UserSchemaDto = UserDto & Document;
type CreateUserDto = UserDto;
type UpdateUserDto = Partial<CreateUserDto>;

export {
    RoleTypes,
    UserDto,
    UserSchemaDto,
    CreateUserDto,
    UpdateUserDto
}