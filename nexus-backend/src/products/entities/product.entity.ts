import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products') // This creates a table named 'products'
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  category: string;

  @Column({ nullable: true })
  image: string;

  @Column({ nullable: true })
  desc: string;

  @Column({ default: 5 })
  rating: number;

  @Column({ default: 0 })
  reviews: number;
}