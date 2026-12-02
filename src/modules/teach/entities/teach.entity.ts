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
import { Subjects } from '../../subjects/entities/subject.entity.js';
import { Teacher } from '../../teacher/entities/teacher.entity.js';

@Entity({ name: 'Teach', comment: 'ຕາຕະລາງຂໍ້ມູນຄູປະຈຳວິຊາ' })
export class Teach {
  @PrimaryGeneratedColumn({ name: 'TeachID', type: 'int', comment: 'ລະຫັດການສອນ' })
  teachId: number;

  @Column({ name: 'SubjectID', type: 'varchar', length: 10, comment: 'ລະຫັດວິຊາ' })
  subjectId: string;

  @Column({ name: 'TCH_ID', type: 'varchar', length: 10, comment: 'ລະຫັດອາຈານ' })
  tchId: string;

  @Column({ name: 'ClassID', type: 'int', comment: 'ລະຫັດຫ້ອງຮຽນ' })
  classId: number;

  @Column({ name: 'Year', type: 'varchar', length: 20, comment: 'ປີ / ສົກຮຽນ' })
  year: string;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Subjects, (subject) => subject.teaches)
  @JoinColumn({ name: 'SubjectID', referencedColumnName: 'subjectId' })
  subject: Relation<Subjects>;

  @ManyToOne(() => Teacher, (teacher) => teacher.teaches)
  @JoinColumn({ name: 'TCH_ID', referencedColumnName: 'tchId' })
  teacher: Relation<Teacher>;

  @ManyToOne(() => Classroom, (classroom) => classroom.teaches)
  @JoinColumn({ name: 'ClassID', referencedColumnName: 'classId' })
  classroom: Relation<Classroom>;
}
