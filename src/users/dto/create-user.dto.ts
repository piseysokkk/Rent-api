import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MinLength } from "class-validator";
import { UserRole } from "../entities/user.entity";


export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @Matches(/^0\d{8,9}$/,{
        message: 'phone must be a valid Cambodian number like 012345678',

    })
    phone: string;

    @IsOptional()
    @IsEmail()
    email?:string;

    @IsString()
    @MinLength(8)
    password:string;

    @IsOptional()
    @IsEnum(UserRole)
    role?: UserRole;
}
