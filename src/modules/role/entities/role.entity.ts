import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { UserRole } from './user-role.entity.js';

@Entity({ name: 'Role', comment: 'ຕາຕະລາງຂໍ້ມູນສິດຜູ້ໃຊ້' })
export class Role {
  @PrimaryGeneratedColumn({ name: 'RoleID', type: 'int', comment: 'ລະຫັດສິດ' })
  roleId: number;

  @Column({
    name: 'RoleName',
    type: 'varchar',
    length: 50,
    unique: true,
    comment: 'ຊື່ສິດ',
  })
  roleName: string;

  @Column({
    name: 'Description',
    type: 'varchar',
    length: 255,
    nullable: true,
    comment: 'ລາຍລະອຽດສິດ',
  })
  description: string | null;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @OneToMany(() => UserRole, (userRole) => userRole.role)
  userRoles: Relation<UserRole[]>;
}
