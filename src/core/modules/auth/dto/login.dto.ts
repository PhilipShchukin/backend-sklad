import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class LoginDto {
  @IsString()
  username: string;  // измените с email на username

  @IsString()
  password: string;

  @IsOptional()
  @IsBoolean()
  is_rules_agree?: boolean; // Согласие с договором (3.1.1.2)
}
