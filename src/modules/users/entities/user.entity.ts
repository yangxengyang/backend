import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Payment } from '../../payment/entities/payment.entity.js';
import { Register } from '../../register/entities/register.entity.js';
import { UserRole } from '../../role/entities/user-role.entity.js';
import { Teacher } from '../../teacher/entities/teacher.entity.js';
import { Track } from '../../track/entities/track.entity.js';

@Entity({ name: 'Users', comment: 'ຕາຕະລາງຂໍ້ມູນຜູ້ໃຊ້ລະບົບ' })
export class Users {
  @PrimaryColumn({ name: 'UserID', type: 'varchar', length: 10, comment: 'ລະຫັດຜູ້ໃຊ້' })
  userId: string;

  @Column({
    name: 'TCH_ID',
    type: 'varchar',
    length: 10,
    unique: true,
    comment: 'ລະຫັດອາຈານ',
  })
  tchId: string;

  @Column({ name: 'UserName', type: 'varchar', length: 50, unique: true, comment: 'ຊື່ຜູ້ໃຊ້' })
  userName: string;

  @Column({ name: 'Password', type: 'varchar', length: 255, select: false, comment: 'ລະຫັດຜ່ານ' })
  password: string;

  @Column({
    name: 'RefreshToken',
    type: 'varchar',
    length: 255,
    nullable: true,
    select: false,
    comment: 'ໂທເຄັນສຳລັບຕໍ່ອາຍຸ',
  })
  refreshToken: string | null;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @OneToOne(() => Teacher, (teacher) => teacher.user)
  @JoinColumn({ name: 'TCH_ID', referencedColumnName: 'tchId' })
  teacher: Relation<Teacher>;

  @OneToMany(() => UserRole, (userRole) => userRole.user)
  userRoles: Relation<UserRole[]>;

  @OneToMany(() => Register, (register) => register.user)
  registers: Relation<Register[]>;

  @OneToMany(() => Payment, (payment) => payment.user)
  payments: Relation<Payment[]>;

  @OneToMany(() => Track, (track) => track.user)
  tracks: Relation<Track[]>;
}
