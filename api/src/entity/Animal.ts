import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity()
export class Animal {

    @PrimaryGeneratedColumn()
    id!: number

    @Column()
    name!: string

    @Column({nullable: true})
    age!: number

    @Column({nullable: true})
    species!: string

    @Column({nullable: true})
    breed!: string

    @Column()
    color!: string

    @Column()
    size!: string

    @Column()
    weight!: number

    @Column()
    description!: string

    @Column()
    status!: string

    @Column()
    imageUrl!: string
}
