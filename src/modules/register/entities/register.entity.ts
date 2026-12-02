import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Payment } from '../../payment/entities/payment.entity.js';
import { SchoolFee } from '../../school-fee/entities/school-fee.entity.js';
import { StudentRoom } from '../../student-room/entities/student-room.entity.js';
import { Student } from '../../student/entities/student.entity.js';
import { Users } from '../../users/entities/user.entity.js';

@Entity({ name: 'Register', comment: 'ຕາຕະລາງຂໍ້ມູນລົງທະບຽນ' })
export class Register {
  @PrimaryColumn({ name: 'Register_ID', type: 'varchar', length: 10, comment: 'ລະຫັດລົງທະບຽນ' })
  registerId: string;

  @Column({ name: 'ST_ID', type: 'varchar', length: 10, comment: 'ລະຫັດນັກຮຽນ' })
  stId: string;

  @Column({ name: 'UserID', type: 'varchar', length: 10, comment: 'ລະຫັດຜູ້ໃຊ້' })
  userId: string;

  @Column({ name: 'FeeID', type: 'int', comment: 'ລະຫັດຄ່າຮຽນ' })
  feeId: number;

  @Column({ name: 'Year', type: 'varchar', length: 20, comment: 'ປີຮຽນ' })
  year: string;

  @Column({ name: 'Level', type: 'varchar', length: 10, comment: 'ຊັ້ນຮຽນ' })
  level: string;

  @Column({ name: 'RegisterDate', type: 'date', comment: 'ວັນທີລົງທະບຽນ' })
  registerDate: string;

  @Column({ name: 'TotalCost', type: 'int', comment: 'ຄ່າຮຽນທັງໝົດ' })
  totalCost: number;

  @Column({
    name: 'isPaid',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະຈ່າຍ',
  })
  isPaid: boolean;

  @Column({ name: 'Paid', type: 'int', default: 0, comment: 'ຈ່າຍແລ້ວ' })
  paid: number;

  @Column({ name: 'Owe', type: 'int', default: 0, comment: 'ຄ້າງຈ່າຍ' })
  owe: number;

  @Column({
    name: 'isOwe',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະຄ້າງຈ່າຍ',
  })
  isOwe: boolean;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Student, (student) => student.registers)
  @JoinColumn({ name: 'ST_ID', referencedColumnName: 'stId' })
  student: Relation<Student>;

  @ManyToOne(() => Users, (user) => user.registers)
  @JoinColumn({ name: 'UserID', referencedColumnName: 'userId' })
  user: Relation<Users>;

  @ManyToOne(() => SchoolFee, (schoolFee) => schoolFee.registers)
  @JoinColumn({ name: 'FeeID', referencedColumnName: 'feeId' })
  schoolFee: Relation<SchoolFee>;

  @OneToMany(() => Payment, (payment) => payment.register)
  payments: Relation<Payment[]>;

  @OneToMany(() => StudentRoom, (studentRoom) => studentRoom.register)
  studentRooms: Relation<StudentRoom[]>;
}
