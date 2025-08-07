import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsBoolean, IsNumber } from 'class-validator';
import { IsUUID } from 'class-validator';

export class CreateAddressDto {
    @ApiProperty()
    @IsString()
    cep: string;

    @ApiProperty()
    @IsNumber()
    stateId: string;

    @ApiProperty()
    @IsNumber()
    cityId: string;

    @ApiProperty()
    @IsString()
    district: string;

    @ApiProperty()
    @IsString()
    address: string;

    @ApiProperty()
    @IsString()
    formattedAddress: string;

    @ApiProperty()
    @IsString()
    number: string;

    @ApiProperty()
    @IsString()
    complement: string;

    @ApiProperty()
    @IsBoolean()
    displayAddress: boolean;
}
