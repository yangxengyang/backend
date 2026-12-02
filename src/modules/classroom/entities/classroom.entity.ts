import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Score } from '../../score/entities/score.entity.js';
import { StudentRoom } from '../../student-room/entities/student-room.entity.js';
import { Teach } from '../../teach/entities/teach.entity.js';
import { TeacherRoom } from '../../teacher-room/entities/teacher-room.entity.js';
import { Track } from '../../track/entities/track.entity.js';

@Entity({ name: 'Classroom', comment: 'ຕາຕະລາງຂໍ້ມູນຫ້ອງຮຽນ' })
export class Classroom {
  @PrimaryGeneratedColumn({ name: 'ClassID', type: 'int', comment: 'ລະຫັດຫ້ອງຮຽນ' })
  classId: number;

  @Column({ name: 'ClassName', type: 'varchar', length: 20, comment: 'ຊື່ຫ້ອງຮຽນ' })
  className: string;

  @Column({ name: 'Contain', type: 'int', comment: 'ບັນຈຸ' })
  contain: number;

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

  @OneToMany(() => Teach, (teach) => teach.classroom)
  teaches: Relation<Teach[]>;

  @OneToMany(() => TeacherRoom, (teacherRoom) => teacherRoom.classroom)
  teacherRooms: Relation<TeacherRoom[]>;

  @OneToMany(() => StudentRoom, (studentRoom) => studentRoom.classroom)
  studentRooms: Relation<StudentRoom[]>;

  @OneToMany(() => Score, (score) => score.classroom)
  scores: Relation<Score[]>;

  @OneToMany(() => Track, (track) => track.classroom)
  tracks: Relation<Track[]>;
}
