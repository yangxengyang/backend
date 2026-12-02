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
import { Province } from './province.entity.js';
import { Village } from './village.entity.js';

@Entity({ name: 'District', comment: 'ຕາຕະລາງຂໍ້ມູນເມືອງ' })
export class District {
  @PrimaryGeneratedColumn({ name: 'DistrictID', type: 'int', comment: 'ລະຫັດເມືອງ' })
  districtId: number;

  @Column({ name: 'DistrictName', type: 'varchar', length: 100, comment: 'ຊື່ເມືອງ' })
  districtName: string;

  @Column({ name: 'ProvinceID', type: 'int', comment: 'ລະຫັດແຂວງ' })
  provinceId: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Province, (province) => province.districts)
  @JoinColumn({ name: 'ProvinceID', referencedColumnName: 'provinceId' })
  province: Relation<Province>;

  @OneToMany(() => Village, (village) => village.district)
  villages: Relation<Village[]>;
}
