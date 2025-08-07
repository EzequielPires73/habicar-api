import { City } from "src/modules/cities/entities/city.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class State {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    abbreviation: string;

    @Column({nullable: true})
    apiValue: number;

    @OneToMany(() => City, city => city.state)
    cities: City[];
}
