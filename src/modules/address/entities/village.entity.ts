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
import { Parrent } from '../../parent/entities/parrent.entity.js';
import { Student } from '../../student/entities/student.entity.js';
import { Teacher } from '../../teacher/entities/teacher.entity.js';
import { District } from './district.entity.js';

@Entity({ name: 'Village', comment: 'ຕາຕະລາງຂໍ້ມູນບ້ານ' })
export class Village {
  @PrimaryGeneratedColumn({ name: 'VillageID', type: 'int', comment: 'ລະຫັດບ້ານ' })
  villageId: number;

  @Column({ name: 'VillageName', type: 'varchar', length: 100, comment: 'ຊື່ບ້ານ' })
  villageName: string;

  @Column({ name: 'DistrictID', type: 'int', comment: 'ລະຫັດເມືອງ' })
  districtId: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => District, (district) => district.villages)
  @JoinColumn({ name: 'DistrictID', referencedColumnName: 'districtId' })
  district: Relation<District>;

  @OneToMany(() => Parrent, (parrent) => parrent.village)
  parrents: Relation<Parrent[]>;

  @OneToMany(() => Student, (student) => student.birthVillage)
  birthStudents: Relation<Student[]>;

  @OneToMany(() => Student, (student) => student.currentVillage)
  currentStudents: Relation<Student[]>;

  @OneToMany(() => Teacher, (teacher) => teacher.village)
  teachers: Relation<Teacher[]>;
}
