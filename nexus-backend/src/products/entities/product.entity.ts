import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products')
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

  // Changed to decimal to allow 4.5
  @Column('decimal', { precision: 3, scale: 1, default: 5 }) 
  rating: number;

  @Column({ default: 0 })
  reviews: number;
}