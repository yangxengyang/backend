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
import { Student } from '../../student/entities/student.entity.js';
import { Parrent } from './parrent.entity.js';

@Entity({
  name: 'StudentParrent',
  comment: 'ຕາຕະລາງເຊື່ອມໂຍງນັກຮຽນ ແລະ ຜູ້ປົກຄອງ',
})
@Unique('UQ_StudentParrent_Student_Parrent', ['stId', 'parrentId'])
export class StudentParrent {
  @PrimaryGeneratedColumn({
    name: 'StudentParrentID',
    type: 'int',
    comment: 'ລະຫັດຄວາມສຳພັນນັກຮຽນ-ຜູ້ປົກຄອງ',
  })
  studentParrentId: number;

  @Column({
    name: 'ST_ID',
    type: 'varchar',
    length: 10,
    comment: 'ລະຫັດນັກຮຽນ',
  })
  stId: string;

  @Column({ name: 'ParrentID', type: 'int', comment: 'ລະຫັດຜູ້ປົກຄອງ' })
  parrentId: number;

  @Column({
    name: 'Relationship',
    type: 'varchar',
    length: 20,
    nullable: true,
    comment: 'ສາຍສຳພັນ',
  })
  relationship: string | null;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Student, (student) => student.studentParrents)
  @JoinColumn({ name: 'ST_ID', referencedColumnName: 'stId' })
  student: Relation<Student>;

  @ManyToOne(() => Parrent, (parrent) => parrent.studentParrents)
  @JoinColumn({ name: 'ParrentID', referencedColumnName: 'parrentId' })
  parrent: Relation<Parrent>;
}
