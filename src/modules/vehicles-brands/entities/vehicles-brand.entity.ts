import { VehiclesModel } from "src/modules/vehicles-models/entities/vehicles-model.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class VehiclesBrand {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    type: string;

    @Column({nullable: true, unique: true})
    apiValue: string;
    
    @Column({nullable: true, unique: true})
    fipeValue: string;

    @OneToMany(() => VehiclesModel, model => model.brand)
    models: VehiclesModel;
}
