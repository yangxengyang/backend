import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Village } from '../../address/entities/village.entity.js';
import { StudentParrent } from './student-parrent.entity.js';

@Entity({ name: 'Parrent', comment: 'ຕາຕະລາງຂໍ້ມູນຜູ້ປົກຄອງ' })
export class Parrent {
  @PrimaryGeneratedColumn({ name: 'ParrentID', type: 'int', comment: 'ລະຫັດຜູ້ປົກຄອງ' })
  parrentId: number;

  @Column({ name: 'Name', type: 'varchar', length: 50, comment: 'ຊື່ຜູ້ປົກຄອງ' })
  name: string;

  @Column({ name: 'Gender', type: 'varchar', length: 50, comment: 'ເພດ' })
  gender: string;

  @Column({ name: 'Surname', type: 'varchar', length: 50, comment: 'ນາມສະກຸນ' })
  surname: string;

  @Column({ name: 'Relationship', type: 'varchar', length: 20, comment: 'ສາຍສຳພັນ' })
  relationship: string;

  @Column({ name: 'Tel', type: 'varchar', length: 20, comment: 'ເບີຕິດຕໍ່' })
  tel: string;

  @Column({ name: 'Email', type: 'varchar', length: 50, nullable: true, comment: 'ອີເມວ' })
  email: string | null;

  @Column({ name: 'VillageID', type: 'int', comment: 'ລະຫັດບ້ານ' })
  villageId: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Village, (village) => village.parrents)
  @JoinColumn({ name: 'VillageID', referencedColumnName: 'villageId' })
  village: Relation<Village>;

  @OneToMany(() => StudentParrent, (studentParrent) => studentParrent.parrent)
  studentParrents: Relation<StudentParrent[]>;
}
