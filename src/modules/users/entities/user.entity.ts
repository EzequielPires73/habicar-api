import { hashSync } from "bcrypt";
import { BeforeInsert, Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    email: string;

    @Column()
    password: string;

     @BeforeInsert()
    hashPassword() {
        if (this.password) {
            this.password = hashSync(this.password, 10);
        }
    }
}
