import {
  IsUUID,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsBoolean,
  IsArray,
  IsDecimal,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateVehicleDto {
  @ApiProperty({ description: 'ID do modelo do veículo' })
  @IsNotEmpty()
  modelId: number;

  @ApiProperty({ description: 'Ano de fabricação' })
  @IsNotEmpty()
  yearManufacture: number;

  @ApiProperty({ description: 'Ano do modelo' })
  @IsNotEmpty()
  yearModel: number;

  @ApiProperty({ description: 'ID da versão do veículo' })
  @IsNumber()
  @IsNotEmpty()
  versionId: number;

  @ApiProperty({ description: 'Preço do veículo', example: 85000.00 })
  @IsNotEmpty()
  price: number;

  @ApiPropertyOptional({ description: 'Aceita troca?', default: false })
  @IsOptional()
  acceptExchange?: boolean;

  @ApiPropertyOptional({ description: 'Tipo de troca (se houver)' })
  @IsString()
  @IsOptional()
  typeExchange?: string;

  @ApiProperty({ description: 'Tipo de combustível' })
  @IsString()
  @IsNotEmpty()
  fuelType: string;

  @ApiPropertyOptional({ description: 'Cor do veículo' })
  @IsString()
  @IsOptional()
  color?: string;

  @ApiPropertyOptional({ description: 'Quilometragem', example: 35000 })
  @IsOptional()
  mileage?: number;

  @ApiPropertyOptional({ description: 'Opcionais do veículo', type: [String] })
  @IsArray()
  @IsOptional()
  optional?: string[];

  @ApiPropertyOptional({ description: 'Diferenciais do veículo', type: [String] })
  @IsArray()
  @IsOptional()
  differences?: string[];

  @ApiProperty({ description: 'Título do anúncio do veículo' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiPropertyOptional({ description: 'Descrição detalhada do veículo' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ description: 'URL da thumbnail principal' })
  @IsString()
  @IsOptional()
  thumbnail?: string;

  @ApiPropertyOptional({ description: 'URLs das imagens do veículo', type: [String] })
  @IsArray()
  @IsOptional()
  images?: string[];
}
