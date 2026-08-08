import { IsNumber, IsString, Length, Max, Min } from 'class-validator';

export class CreatePropertyDto {
  @IsString({ always: true })
  @Length(3, 50, { message: 'Name must be between 3 and 50 characters' })
  name!: string;
  @IsString({ always: true })
  @Length(10, 100, { groups: ['create'] })
  @Length(10, 200, { groups: ['update'] })
  description!: string;
  @IsNumber()
  @Min(1) // Giá trị nhỏ nhất
  @Max(1000000000) // Giá trị lớn nhất (tùy chỉnh theo nhu cầu)
  price!: number;
}
