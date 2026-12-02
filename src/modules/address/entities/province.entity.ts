import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { District } from './district.entity.js';

@Entity({ name: 'Province', comment: 'ຕາຕະລາງຂໍ້ມູນແຂວງ' })
export class Province {
  @PrimaryGeneratedColumn({ name: 'ProvinceID', type: 'int', comment: 'ລະຫັດແຂວງ' })
  provinceId: number;

  @Column({ name: 'ProvinceName', type: 'varchar', length: 100, comment: 'ຊື່ແຂວງ' })
  provinceName: string;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @OneToMany(() => District, (district) => district.province)
  districts: Relation<District[]>;
}
