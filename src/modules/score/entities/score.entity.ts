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
import { Student } from '../../student/entities/student.entity.js';
import { Subjects } from '../../subjects/entities/subject.entity.js';

@Entity({ name: 'Score', comment: 'ຕາຕະລາງຂໍ້ມູນຄະແນນ' })
export class Score {
  @PrimaryGeneratedColumn({ name: 'ScoreID', type: 'int', comment: 'ລະຫັດຄະແນນ' })
  scoreId: number;

  @Column({ name: 'ST_ID', type: 'varchar', length: 10, comment: 'ລະຫັດນັກຮຽນ' })
  stId: string;

  @Column({ name: 'ClassID', type: 'int', comment: 'ລະຫັດຫ້ອງຮຽນ' })
  classId: number;

  @Column({ name: 'SubjectID', type: 'varchar', length: 10, comment: 'ລະຫັດວິຊາ' })
  subjectId: string;

  @Column({ name: 'Year', type: 'varchar', length: 20, comment: 'ປີຮຽນ' })
  year: string;

  @Column({ name: 'Month', type: 'varchar', length: 20, comment: 'ເດືອນ/ພາກຮຽນ' })
  month: string;

  @Column({ name: 'Score', type: 'float', comment: 'ຄະແນນ' })
  score: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Student, (student) => student.scores)
  @JoinColumn({ name: 'ST_ID', referencedColumnName: 'stId' })
  student: Relation<Student>;

  @ManyToOne(() => Classroom, (classroom) => classroom.scores)
  @JoinColumn({ name: 'ClassID', referencedColumnName: 'classId' })
  classroom: Relation<Classroom>;

  @ManyToOne(() => Subjects, (subject) => subject.scores)
  @JoinColumn({ name: 'SubjectID', referencedColumnName: 'subjectId' })
  subject: Relation<Subjects>;
}
