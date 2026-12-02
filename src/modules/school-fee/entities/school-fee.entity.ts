import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Register } from '../../register/entities/register.entity.js';

@Entity({ name: 'SchoolFee', comment: 'ຕາຕະລາງຂໍ້ມູນຄ່າຮຽນ' })
export class SchoolFee {
  @PrimaryGeneratedColumn({ name: 'FeeID', type: 'int', comment: 'ລະຫັດຄ່າຮຽນ' })
  feeId: number;

  @Column({ name: 'Level', type: 'varchar', length: 10, comment: 'ຊັ້ນຮຽນ' })
  level: string;

  @Column({ name: 'Cost', type: 'int', comment: 'ຄ່າຮຽນ' })
  cost: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @OneToMany(() => Register, (register) => register.schoolFee)
  registers: Relation<Register[]>;
}
