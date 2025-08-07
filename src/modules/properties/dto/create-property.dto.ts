// dto/create-property.dto.ts
import {
    IsString,
    IsEnum,
    IsOptional,
    IsNumber,
    IsBoolean,
    IsArray,
    ValidateNested,
    IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';
import { CreateAddressDto } from 'src/modules/address/dto/create-address.dto';
import { ApiProperty } from '@nestjs/swagger';

enum PropertyAdType {
    alugar = 'Alugar',
    vender = 'Vender',
}

enum PropertyType {
    apartamento = 'Apartamento',
    casasSobrados = 'Casas & Sobrados',
    casaCondominio = 'Casa em Condomínio',
    kitnetsStudios = 'Kitnets & Studios',
    flats = 'Flats',
    lofts = 'Lofts',
    cobertura = 'Cobertura',
    sitiosChacaras = 'Sítios & Chácaras',
}

export class CreatePropertyDto {
    @ApiProperty()
    @IsEnum(PropertyAdType)
    adType: PropertyAdType;

    @ApiProperty()
    @IsEnum(PropertyType)
    type: PropertyType;

    @ApiProperty()
    @IsString()
    title: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty()
    @IsNumber()
    rooms: number;

    @ApiProperty()
    @IsNumber()
    suites: number;

    @ApiProperty()
    @IsNumber()
    bathrooms: number;

    @ApiProperty()
    @IsNumber()
    garages: number;

    @ApiProperty()
    @IsBoolean()
    allowsPets: boolean;

    @ApiProperty()
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    privateArea?: string[];

    @ApiProperty()
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    commonArea?: string[];

    @ApiProperty()
    @IsNumber()
    usefulArea: number;

    @ApiProperty()
    @IsNumber()
    totalArea: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    condominiumPrice?: number;

    @ApiProperty()
    @IsBoolean()
    condominiumExempt: boolean;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    iptuPrice?: number;

    @ApiProperty()
    @IsBoolean()
    iptuExempt: boolean;

    @ApiProperty()
    @IsNumber()
    price: number;

    @ApiProperty()
    @ValidateNested()
    @Type(() => CreateAddressDto)
    address: CreateAddressDto;

    @ApiProperty()
    @IsUUID()
    publishedById: string;

    @ApiProperty()
    @IsOptional()
    @IsString()
    thumbnail?: string;

    @ApiProperty()
    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    images: string[];
}
