import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Register } from '../../register/entities/register.entity.js';
import { Users } from '../../users/entities/user.entity.js';

@Entity({ name: 'Payment', comment: 'ຕາຕະລາງຂໍ້ມູນຊຳລະຄ່າຮຽນ' })
export class Payment {
  @PrimaryGeneratedColumn({ name: 'PaymentID', type: 'int', comment: 'ລະຫັດຊຳລະຄ່າຮຽນ' })
  paymentId: number;

  @Column({ name: 'RegisterID', type: 'varchar', length: 10, comment: 'ລະຫັດລົງທະບຽນ' })
  registerId: string;

  @Column({ name: 'UserID', type: 'varchar', length: 10, comment: 'ລະຫັດຜູ້ໃຊ້ລະບົບ' })
  userId: string;

  @Column({ name: 'PaymentDate', type: 'date', comment: 'ວັນທີຊຳລະຄ່າຮຽນ' })
  paymentDate: string;

  @Column({ name: 'TotalCost', type: 'int', comment: 'ຄ່າຮຽນທັງໝົດ' })
  totalCost: number;

  @Column({ name: 'OldOwe', type: 'int', comment: 'ຄ່າຮຽນທີ່ຈ່າຍແລ້ວ' })
  oldOwe: number;

  @Column({ name: 'Pay', type: 'int', comment: 'ຄ່າຮຽນທີ່ຄ້າງຈ່າຍ' })
  pay: number;

  @Column({ name: 'Status', type: 'varchar', length: 50, comment: 'ສະຖານະ' })
  status: string;

  @ManyToOne(() => Register, (register) => register.payments)
  @JoinColumn({ name: 'RegisterID', referencedColumnName: 'registerId' })
  register: Relation<Register>;

  @ManyToOne(() => Users, (user) => user.payments)
  @JoinColumn({ name: 'UserID', referencedColumnName: 'userId' })
  user: Relation<Users>;
}
