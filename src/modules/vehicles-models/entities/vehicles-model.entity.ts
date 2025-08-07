import { VehiclesBrand } from "src/modules/vehicles-brands/entities/vehicles-brand.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class VehiclesModel {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ nullable: true, unique: true })
    fipeValue: string;

    @Column({ nullable: true, unique: true })
    apiValue: number;

    @ManyToOne(() => VehiclesBrand, brand => brand.models)
    brand: VehiclesBrand;
}
