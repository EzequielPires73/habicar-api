import { City } from "src/modules/cities/entities/city.entity";
import { State } from "src/modules/states/entities/state.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Address {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    cep: string;

    @ManyToOne(() => State)
    state: State;

    @ManyToOne(() => City)
    city: City;

    @Column()
    district: string;

    @Column()
    address: string;

    @Column()
    formattedAddress: string;

    @Column()
    number: string;

    @Column()
    complement: string;

    @Column()
    displayAddress: boolean;
}
