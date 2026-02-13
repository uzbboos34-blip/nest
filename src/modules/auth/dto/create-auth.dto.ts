import { IsMobilePhone, IsString } from "class-validator"

export class CreateAuthDto {
    @IsMobilePhone('uz-UZ')
    phone: string

    @IsString()
    password: string
}
