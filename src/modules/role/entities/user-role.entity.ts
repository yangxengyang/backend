import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Users } from '../../users/entities/user.entity.js';
import { Role } from './role.entity.js';

@Entity({ name: 'UserRole', comment: 'ຕາຕະລາງກຳນົດສິດໃຫ້ຜູ້ໃຊ້' })
@Unique('UQ_UserRole_User_Role', ['userId', 'roleId'])
export class UserRole {
  @PrimaryGeneratedColumn({
    name: 'UserRoleID',
    type: 'int',
    comment: 'ລະຫັດກຳນົດສິດຜູ້ໃຊ້',
  })
  userRoleId: number;

  @Column({
    name: 'UserID',
    type: 'varchar',
    length: 10,
    comment: 'ລະຫັດຜູ້ໃຊ້',
  })
  userId: string;

  @Column({ name: 'RoleID', type: 'int', comment: 'ລະຫັດສິດ' })
  roleId: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Users, (user) => user.userRoles)
  @JoinColumn({ name: 'UserID', referencedColumnName: 'userId' })
  user: Relation<Users>;

  @ManyToOne(() => Role, (role) => role.userRoles)
  @JoinColumn({ name: 'RoleID', referencedColumnName: 'roleId' })
  role: Relation<Role>;
}
