import {
  Column,
  Entity,
  OneToMany,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Score } from '../../score/entities/score.entity.js';
import { Teach } from '../../teach/entities/teach.entity.js';

@Entity({ name: 'Subjects', comment: 'ຕາຕະລາງຂໍ້ມູນວິຊາ' })
export class Subjects {
  @PrimaryColumn({ name: 'SubjectID', type: 'varchar', length: 10, comment: 'ລະຫັດວິຊາ' })
  subjectId: string;

  @Column({ name: 'SubjectName', type: 'varchar', length: 50, comment: 'ຊື່ວິຊາ' })
  subjectName: string;

  @Column({ name: 'Level', type: 'varchar', length: 10, comment: 'ຊັ້ນຮຽນ' })
  level: string;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @OneToMany(() => Teach, (teach) => teach.subject)
  teaches: Relation<Teach[]>;

  @OneToMany(() => Score, (score) => score.subject)
  scores: Relation<Score[]>;
}
