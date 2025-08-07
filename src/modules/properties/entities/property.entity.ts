import { Address } from "src/modules/address/entities/address.entity";
import { User } from "src/modules/users/entities/user.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";

enum PropertyAdType {
    alugar = 'Alugar',
    vender = 'Vender'
}

enum PropertyType {
    apartamento = 'Apartamento',
    casasSobrados = 'Casas & Sobrados',
    casaCondominio = 'Casa em Condomínio',
    kitnetsStudios = 'Kitnets & Studios',
    flats = 'Flats',
    lofts = 'Lofts',
    cobertura = 'Cobertura',
    sitiosChacaras = 'Sítios & Chácaras'
}

@Entity()
export class Property {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'simple-enum', enum: PropertyAdType, default: PropertyAdType.alugar })
    adType: PropertyAdType;

    @Column({ type: 'simple-enum', enum: PropertyType, default: PropertyType.apartamento })
    type: PropertyType;

    @Column({nullable: false})
    title: string;

    @Column({type: 'longtext', nullable: true})
    description: string;

    @Column({ default: 0 })
    rooms: number;

    @Column({ default: 0 })
    suites: number;

    @Column({ default: 0 })
    bathrooms: number;

    @Column({ default: 0 })
    garages: number;

    @Column({ default: false })
    allowsPets: boolean;

    @Column({type: 'simple-array', nullable: true})
    privateArea: Array<string>;

    @Column({type: 'simple-array', nullable: true})
    commonArea: Array<string>;

    @Column({default: 0})
    usefulArea: number;

    @Column({default: 0})
    totalArea: number;

    @Column({type: 'decimal', nullable: true})
    condominiumPrice: number;

    @Column({ default: false })
    condominiumExempt: boolean;
    
    @Column({type: 'decimal', nullable: true})
    iptuPrice: number;
    
    @Column({ default: false })
    iptuExempt: boolean;

    @Column({type: 'decimal'})
    price: number;

    @OneToOne(() => Address, {nullable: false, cascade: true,})
    @JoinColumn()
    address: Address;

    @ManyToOne(() => User, {nullable: false})
    publishedBy: User;

    @Column({nullable: true})
    thumbnail: string;

    @Column({type: 'simple-array', nullable: true})
    images: Array<string>;
}
