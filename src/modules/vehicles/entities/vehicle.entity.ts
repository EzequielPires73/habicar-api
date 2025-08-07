import { VehiclesModel } from "src/modules/vehicles-models/entities/vehicles-model.entity";
import { VehiclesVersion } from "src/modules/vehicles-versions/entities/vehicles-version.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

export enum VehicleType {
    carro='carro',
    moto='moto',
}

@Entity()
export class Vehicle {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({type: 'simple-enum', enum: VehicleType, default: VehicleType.carro})
    type: string;

    @ManyToOne(() => VehiclesModel)
    model: VehiclesModel;

    @Column()
    yearManufacture: number;

    @Column()
    yearModel: number;

    @ManyToOne(() => VehiclesVersion)
    version: VehiclesVersion;

    @Column({type: 'decimal'})
    price: number;

    @Column({default: false})
    acceptExchange: boolean;

    @Column()
    typeExchange: string;

    @Column()
    fuelType: string;

    @Column({nullable: true})
    color: string;

    @Column({default: 0})
    mileage: number;

    @Column({type: 'simple-array', nullable: true})
    optional: Array<string>;

    @Column({type: 'simple-array', nullable: true})
    differences: Array<string>;

    @Column({nullable: false})
    title: string;

    @Column({type: 'longtext', nullable: true})
    description: string;

    @Column({ nullable: true })
    thumbnail: string;

    @Column({ type: 'simple-array', nullable: true })
    images: Array<string>;
}
