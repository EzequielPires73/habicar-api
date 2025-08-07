import { State } from "src/modules/states/entities/state.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class City {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    codeIbge: string;

    @ManyToOne(() => State, state => state.cities)
    state: State;
}
