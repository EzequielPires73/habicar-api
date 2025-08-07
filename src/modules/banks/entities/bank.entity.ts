import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Bank {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column()
    ispb: string;

    @Column()
    name: string;

    @Column()
    code: number;

    @Column()
    fullName: string;
}
