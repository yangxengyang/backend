import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Classroom } from '../../classroom/entities/classroom.entity.js';
import { Register } from '../../register/entities/register.entity.js';
import { Student } from '../../student/entities/student.entity.js';

@Entity({ name: 'StudentRoom', comment: 'ຕາຕະລາງຂໍ້ມູນນັກຮຽນປະຈຳຫ້ອງ' })
export class StudentRoom {
  @PrimaryGeneratedColumn({ name: 'STR_ID', type: 'int', comment: 'ລະຫັດຈັດຫ້ອງຮຽນ' })
  strId: number;

  @Column({ name: 'ClassID', type: 'int', comment: 'ລະຫັດຫ້ອງຮຽນ' })
  classId: number;

  @Column({ name: 'ST_ID', type: 'varchar', length: 10, comment: 'ລະຫັດນັກຮຽນ' })
  stId: string;

  @Column({ name: 'Status', type: 'varchar', length: 30, comment: 'ສະຖານະການຮຽນ' })
  status: string;

  @Column({ name: 'RegisterID', type: 'varchar', length: 10, comment: 'ລະຫັດລົງທະບຽນ' })
  registerId: string;

  @Column({ name: 'Year', type: 'varchar', length: 20, comment: 'ສົກຮຽນ' })
  year: string;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Classroom, (classroom) => classroom.studentRooms)
  @JoinColumn({ name: 'ClassID', referencedColumnName: 'classId' })
  classroom: Relation<Classroom>;

  @ManyToOne(() => Student, (student) => student.studentRooms)
  @JoinColumn({ name: 'ST_ID', referencedColumnName: 'stId' })
  student: Relation<Student>;

  @ManyToOne(() => Register, (register) => register.studentRooms)
  @JoinColumn({ name: 'RegisterID', referencedColumnName: 'registerId' })
  register: Relation<Register>;
}
