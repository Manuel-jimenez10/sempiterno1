
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, IsDateString } from 'class-validator';

export class CreateMedicalServiceDto {
  @ApiProperty({ example: 'Consulta General' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Chequeo médico básico' })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({ example: 50 })
  @IsNotEmpty()
  @IsNumber()
  cost: number;

  @ApiProperty({ example: '30 mins' })
  @IsNotEmpty()
  @IsString()
  duration: string;

  @ApiProperty({ example: '2023-10-25' })
  @IsNotEmpty()
  @IsDateString()
  availableDate: string;
}
