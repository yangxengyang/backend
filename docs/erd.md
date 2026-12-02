# School Management System — Entity-Relationship Diagram (ERD)

ໂຄງສ້າງຖານຂໍ້ມູນປັດຈຸບັນຂອງ `Somsamai_School-db` (**20 ຕາຕະລາງ / 30 Foreign Keys**).

---

## 1. ແຜນວາດ ERD (Mermaid Diagram)

```mermaid
erDiagram
    Province {
        int ProvinceID PK "ລະຫັດແຂວງ"
        varchar ProvinceName "ຊື່ແຂວງ"
        bit isDelete "ສະຖານະການລົບ"
    }

    District {
        int DistrictID PK "ລະຫັດເມືອງ"
        varchar DistrictName "ຊື່ເມືອງ"
        int ProvinceID FK "ລະຫັດແຂວງ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Village {
        int VillageID PK "ລະຫັດບ້ານ"
        varchar VillageName "ຊື່ບ້ານ"
        int DistrictID FK "ລະຫັດເມືອງ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Parrent {
        int ParrentID PK "ລະຫັດຜູ້ປົກຄອງ"
        varchar Name "ຊື່ຜູ້ປົກຄອງ"
        varchar Gender "ເພດ"
        varchar Surname "ນາມສະກຸນ"
        varchar Relationship "ສາຍສຳພັນ"
        varchar Tel "ເບີຕິດຕໍ່"
        varchar Email "ອີເມວ"
        int VillageID FK "ລະຫັດບ້ານ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Student {
        varchar ST_ID PK "ລະຫັດນັກຮຽນ"
        varchar ST_Gender "ເພດ"
        varchar ST_Name "ຊື່ນັກຮຽນ"
        varchar ST_Surname "ນາມສະກຸນ"
        longblob ST_Picture "ຮູບ"
        date ST_DOB "ວັນເດືອນປີເກີດ"
        varchar ST_Tel "ເບີໂທລະສັບ"
        varchar ST_Email "ອີເມວ"
        varchar ST_Ethnic "ຊົນເຜົ່າ"
        varchar ST_Religion "ສາສະໜາ"
        int BirthVillageID FK "ລະຫັດບ້ານເກີດ"
        int CurrentVillageID FK "ລະຫັດບ້ານຢູ່ປະຈຸບັນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    StudentParrent {
        int StudentParrentID PK "ລະຫັດເຊື່ອມໂຍງ"
        varchar ST_ID FK "ລະຫັດນັກຮຽນ"
        int ParrentID FK "ລະຫັດຜູ້ປົກຄອງ"
        varchar Relationship "ສາຍສຳພັນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Teacher {
        varchar TCH_ID PK "ລະຫັດອາຈານ"
        varchar TCH_Gender "ເພດ"
        varchar TCH_Name "ຊື່ອາຈານ"
        varchar TCH_Surname "ນາມສະກຸນ"
        longblob TCH_Picture "ຮູບ"
        date TCH_DOB "ວັນເດືອນປີເກີດ"
        varchar TCH_Tel "ເບີໂທລະສັບ"
        varchar TCH_Email "ອີເມວ"
        varchar TCH_Ethnic "ຊົນເຜົ່າ"
        varchar TCH_Religion "ສາສະໜາ"
        varchar Degree "ວຸດການສຶກສາ"
        varchar Major "ສາຂາວິຊາ"
        int VillageID FK "ລະຫັດບ້ານ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Users {
        varchar UserID PK "ລະຫັດຜູ້ໃຊ້"
        varchar TCH_ID FK,UK "ລະຫັດອາຈານ"
        varchar UserName UK "ຊື່ຜູ້ໃຊ້"
        varchar Password "ລະຫັດຜ່ານ hash"
        varchar RefreshToken "ໂທເຄັນຕໍ່ອາຍຸ hash"
        bit isDelete "ສະຖານະການລົບ"
    }

    Role {
        int RoleID PK "ລະຫັດສິດ"
        varchar RoleName UK "ຊື່ສິດ"
        varchar Description "ລາຍລະອຽດສິດ"
        bit isDelete "ສະຖານະການລົບ"
    }

    UserRole {
        int UserRoleID PK "ລະຫັດກຳນົດສິດ"
        varchar UserID FK "ລະຫັດຜູ້ໃຊ້"
        int RoleID FK "ລະຫັດສິດ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Classroom {
        int ClassID PK "ລະຫັດຫ້ອງຮຽນ"
        varchar ClassName "ຊື່ຫ້ອງຮຽນ"
        int Contain "ບັນຈຸ"
        varchar Level "ຊັ້ນຮຽນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Subjects {
        varchar SubjectID PK "ລະຫັດວິຊາ"
        varchar SubjectName "ຊື່ວິຊາ"
        varchar Level "ຊັ້ນຮຽນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    SchoolFee {
        int FeeID PK "ລະຫັດຄ່າຮຽນ"
        varchar Level "ຊັ້ນຮຽນ"
        int Cost "ຄ່າຮຽນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Teach {
        int TeachID PK "ລະຫັດການສອນ"
        varchar SubjectID FK "ລະຫັດວິຊາ"
        varchar TCH_ID FK "ລະຫັດອາຈານ"
        int ClassID FK "ລະຫັດຫ້ອງຮຽນ"
        varchar Year "ສົກຮຽນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    TeacherRoom {
        int TCR_ID PK "ລະຫັດຄູປະຈຳຫ້ອງ"
        int ClassID FK "ລະຫັດຫ້ອງຮຽນ"
        varchar TCH_ID FK "ລະຫັດອາຈານ"
        varchar Year "ສົກຮຽນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Register {
        varchar Register_ID PK "ລະຫັດລົງທະບຽນ"
        varchar ST_ID FK "ລະຫັດນັກຮຽນ"
        varchar UserID FK "ລະຫັດຜູ້ໃຊ້"
        int FeeID FK "ລະຫັດຄ່າຮຽນ"
        varchar Year "ປີຮຽນ"
        varchar Level "ຊັ້ນຮຽນ"
        date RegisterDate "ວັນທີລົງທະບຽນ"
        int TotalCost "ຄ່າຮຽນທັງໝົດ"
        bit isPaid "ສະຖານະຈ່າຍ"
        int Paid "ຈ່າຍແລ້ວ"
        int Owe "ຄ້າງຈ່າຍ"
        bit isOwe "ສະຖານະຄ້າງຈ່າຍ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Payment {
        int PaymentID PK "ລະຫັດຊຳລະຄ່າຮຽນ"
        varchar RegisterID FK "ລະຫັດລົງທະບຽນ"
        varchar UserID FK "ລະຫັດຜູ້ໃຊ້ລະບົບ"
        date PaymentDate "ວັນທີຊຳລະ"
        int TotalCost "ຄ່າຮຽນທັງໝົດ"
        int OldOwe "ຍອດເກົ່າ"
        int Pay "ຈຳນວນຊຳລະ"
        varchar Status "ສະຖານະ"
    }

    StudentRoom {
        int STR_ID PK "ລະຫັດຈັດຫ້ອງຮຽນ"
        int ClassID FK "ລະຫັດຫ້ອງຮຽນ"
        varchar ST_ID FK "ລະຫັດນັກຮຽນ"
        varchar Status "ສະຖານະການຮຽນ"
        varchar RegisterID FK "ລະຫັດລົງທະບຽນ"
        varchar Year "ສົກຮຽນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Score {
        int ScoreID PK "ລະຫັດຄະແນນ"
        varchar ST_ID FK "ລະຫັດນັກຮຽນ"
        int ClassID FK "ລະຫັດຫ້ອງຮຽນ"
        varchar SubjectID FK "ລະຫັດວິຊາ"
        varchar Year "ປີຮຽນ"
        varchar Month "ເດືອນ ຫຼື ພາກຮຽນ"
        float Score "ຄະແນນ"
        bit isDelete "ສະຖານະການລົບ"
    }

    Track {
        int TrackID PK "ລະຫັດຕິດຕາມ"
        varchar ST_ID FK "ລະຫັດນັກຮຽນ"
        int ClassID FK "ລະຫັດຫ້ອງຮຽນ"
        varchar UserID FK "ລະຫັດຜູ້ບັນທຶກ"
        varchar Year "ສົກຮຽນ"
        varchar Month "ເດືອນ"
        int AbsentAmount "ຈຳນວນວັນຂາດ"
        int ReasomAmount "ຈຳນວນເຫດຜົນ"
    }

    Province ||--o{ District : "has"
    District ||--o{ Village : "has"
    Village ||--o{ Parrent : "address"
    Village ||--o{ Student : "birth_address"
    Village ||--o{ Student : "current_address"
    Village ||--o{ Teacher : "address"

    Student ||--o{ StudentParrent : "linked"
    Parrent ||--o{ StudentParrent : "linked"

    Teacher ||--o| Users : "account"
    Users ||--o{ UserRole : "assigned"
    Role ||--o{ UserRole : "contains"

    Subjects ||--o{ Teach : "subject"
    Teacher ||--o{ Teach : "assigned"
    Classroom ||--o{ Teach : "teaches"

    Classroom ||--o{ TeacherRoom : "has"
    Teacher ||--o{ TeacherRoom : "manages"

    Student ||--o{ Register : "registers"
    Users ||--o{ Register : "processes"
    SchoolFee ||--o{ Register : "fee"

    Register ||--o{ Payment : "receives"
    Users ||--o{ Payment : "collects"

    Classroom ||--o{ StudentRoom : "contains"
    Student ||--o{ StudentRoom : "assigned"
    Register ||--o{ StudentRoom : "enrollment"

    Student ||--o{ Score : "obtains"
    Classroom ||--o{ Score : "records"
    Subjects ||--o{ Score : "subject"

    Student ||--o{ Track : "attendance"
    Classroom ||--o{ Track : "classroom"
    Users ||--o{ Track : "records"
```

---

## 2. ໂຄ້ດ DBML (ສຳລັບ Copy ໄປວາງໃນ [dbdiagram.io](https://dbdiagram.io))

```dbml
Table Province {
  ProvinceID int [pk, increment, note: 'ລະຫັດແຂວງ']
  ProvinceName varchar(100) [not null, note: 'ຊື່ແຂວງ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນແຂວງ'
}

Table District {
  DistrictID int [pk, increment, note: 'ລະຫັດເມືອງ']
  DistrictName varchar(100) [not null, note: 'ຊື່ເມືອງ']
  ProvinceID int [not null, ref: > Province.ProvinceID, note: 'ລະຫັດແຂວງ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນເມືອງ'
}

Table Village {
  VillageID int [pk, increment, note: 'ລະຫັດບ້ານ']
  VillageName varchar(100) [not null, note: 'ຊື່ບ້ານ']
  DistrictID int [not null, ref: > District.DistrictID, note: 'ລະຫັດເມືອງ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນບ້ານ'
}

Table Parrent {
  ParrentID int [pk, increment, note: 'ລະຫັດຜູ້ປົກຄອງ']
  Name varchar(50) [not null, note: 'ຊື່ຜູ້ປົກຄອງ']
  Gender varchar(50) [not null, note: 'ເພດ']
  Surname varchar(50) [not null, note: 'ນາມສະກຸນ']
  Relationship varchar(20) [not null, note: 'ສາຍສຳພັນ']
  Tel varchar(20) [not null, note: 'ເບີຕິດຕໍ່']
  Email varchar(50) [note: 'ອີເມວ']
  VillageID int [not null, ref: > Village.VillageID, note: 'ລະຫັດບ້ານ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຜູ້ປົກຄອງ'
}

Table Student {
  ST_ID varchar(10) [pk, note: 'ລະຫັດນັກຮຽນ']
  ST_Gender varchar(5) [not null, note: 'ເພດ']
  ST_Name varchar(50) [not null, note: 'ຊື່ນັກຮຽນ']
  ST_Surname varchar(50) [not null, note: 'ນາມສະກຸນ']
  ST_Picture longblob [not null, note: 'ຮູບ']
  ST_DOB date [not null, note: 'ວັນເດືອນປີເກີດ']
  ST_Tel varchar(20) [not null, note: 'ເບີໂທລະສັບ']
  ST_Email varchar(50) [note: 'ອີເມວ']
  ST_Ethnic varchar(50) [not null, note: 'ຊົນເຜົ່າ']
  ST_Religion varchar(50) [not null, note: 'ສາສະໜາ']
  BirthVillageID int [not null, ref: > Village.VillageID, note: 'ລະຫັດບ້ານເກີດ']
  CurrentVillageID int [not null, ref: > Village.VillageID, note: 'ລະຫັດບ້ານຢູ່ປະຈຸບັນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນນັກຮຽນ'
}

Table StudentParrent {
  StudentParrentID int [pk, increment, note: 'ລະຫັດຄວາມສຳພັນນັກຮຽນ-ຜູ້ປົກຄອງ']
  ST_ID varchar(10) [not null, ref: > Student.ST_ID, note: 'ລະຫັດນັກຮຽນ']
  ParrentID int [not null, ref: > Parrent.ParrentID, note: 'ລະຫັດຜູ້ປົກຄອງ']
  Relationship varchar(20) [note: 'ສາຍສຳພັນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']

  indexes {
    (ST_ID, ParrentID) [unique]
  }
  Note: 'ຕາຕະລາງເຊື່ອມໂຍງນັກຮຽນ ແລະ ຜູ້ປົກຄອງ'
}

Table Teacher {
  TCH_ID varchar(10) [pk, note: 'ລະຫັດອາຈານ']
  TCH_Gender varchar(5) [not null, note: 'ເພດ']
  TCH_Name varchar(50) [not null, note: 'ຊື່ອາຈານ']
  TCH_Surname varchar(50) [not null, note: 'ນາມສະກຸນ']
  TCH_Picture longblob [not null, note: 'ຮູບ']
  TCH_DOB date [not null, note: 'ວັນເດືອນປີເກີດ']
  TCH_Tel varchar(20) [not null, note: 'ເບີໂທລະສັບ']
  TCH_Email varchar(50) [not null, note: 'ອີເມວ']
  TCH_Ethnic varchar(50) [not null, note: 'ຊົນເຜົ່າ']
  TCH_Religion varchar(50) [not null, note: 'ສາສະໜາ']
  Degree varchar(20) [not null, note: 'ວຸດການສຶກສາ']
  Major varchar(50) [not null, note: 'ສາຂາວິຊາ']
  VillageID int [not null, ref: > Village.VillageID, note: 'ລະຫັດບ້ານ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນອາຈານ'
}

Table Users {
  UserID varchar(10) [pk, note: 'ລະຫັດຜູ້ໃຊ້']
  TCH_ID varchar(10) [not null, unique, ref: - Teacher.TCH_ID, note: 'ລະຫັດອາຈານ']
  UserName varchar(50) [not null, unique, note: 'ຊື່ຜູ້ໃຊ້']
  Password varchar(255) [not null, note: 'ລະຫັດຜ່ານ']
  RefreshToken varchar(255) [note: 'ໂທເຄັນສຳລັບຕໍ່ອາຍຸ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຜູ້ໃຊ້ລະບົບ'
}

Table Role {
  RoleID int [pk, increment, note: 'ລະຫັດສິດ']
  RoleName varchar(50) [not null, unique, note: 'ຊື່ສິດ']
  Description varchar(255) [note: 'ລາຍລະອຽດສິດ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນສິດຜູ້ໃຊ້'
}

Table UserRole {
  UserRoleID int [pk, increment, note: 'ລະຫັດກຳນົດສິດຜູ້ໃຊ້']
  UserID varchar(10) [not null, ref: > Users.UserID, note: 'ລະຫັດຜູ້ໃຊ້']
  RoleID int [not null, ref: > Role.RoleID, note: 'ລະຫັດສິດ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']

  indexes {
    (UserID, RoleID) [unique]
  }
  Note: 'ຕາຕະລາງກຳນົດສິດໃຫ້ຜູ້ໃຊ້'
}

Table Classroom {
  ClassID int [pk, increment, note: 'ລະຫັດຫ້ອງຮຽນ']
  ClassName varchar(20) [not null, note: 'ຊື່ຫ້ອງຮຽນ']
  Contain int [not null, note: 'ບັນຈຸ']
  Level varchar(10) [not null, note: 'ຊັ້ນຮຽນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຫ້ອງຮຽນ'
}

Table Subjects {
  SubjectID varchar(10) [pk, note: 'ລະຫັດວິຊາ']
  SubjectName varchar(50) [not null, note: 'ຊື່ວິຊາ']
  Level varchar(10) [not null, note: 'ຊັ້ນຮຽນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນວິຊາ'
}

Table SchoolFee {
  FeeID int [pk, increment, note: 'ລະຫັດຄ່າຮຽນ']
  Level varchar(10) [not null, note: 'ຊັ້ນຮຽນ']
  Cost int [not null, note: 'ຄ່າຮຽນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຄ່າຮຽນ'
}

Table Teach {
  TeachID int [pk, increment, note: 'ລະຫັດການສອນ']
  SubjectID varchar(10) [not null, ref: > Subjects.SubjectID, note: 'ລະຫັດວິຊາ']
  TCH_ID varchar(10) [not null, ref: > Teacher.TCH_ID, note: 'ລະຫັດອາຈານ']
  ClassID int [not null, ref: > Classroom.ClassID, note: 'ລະຫັດຫ້ອງຮຽນ']
  Year varchar(20) [not null, note: 'ປີ / ສົກຮຽນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຄູປະຈຳວິຊາ'
}

Table TeacherRoom {
  TCR_ID int [pk, increment, note: 'ລະຫັດຄູປະຈຳຫ້ອງ']
  ClassID int [not null, ref: > Classroom.ClassID, note: 'ລະຫັດຫ້ອງຮຽນ']
  TCH_ID varchar(10) [not null, ref: > Teacher.TCH_ID, note: 'ລະຫັດອາຈານ']
  Year varchar(20) [not null, note: 'ສົກຮຽນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຄູປະຈຳຫ້ອງ'
}

Table Register {
  Register_ID varchar(10) [pk, note: 'ລະຫັດລົງທະບຽນ']
  ST_ID varchar(10) [not null, ref: > Student.ST_ID, note: 'ລະຫັດນັກຮຽນ']
  UserID varchar(10) [not null, ref: > Users.UserID, note: 'ລະຫັດຜູ້ໃຊ້']
  FeeID int [not null, ref: > SchoolFee.FeeID, note: 'ລະຫັດຄ່າຮຽນ']
  Year varchar(20) [not null, note: 'ປີຮຽນ']
  Level varchar(10) [not null, note: 'ຊັ້ນຮຽນ']
  RegisterDate date [not null, note: 'ວັນທີລົງທະບຽນ']
  TotalCost int [not null, note: 'ຄ່າຮຽນທັງໝົດ']
  isPaid bit [not null, default: 0, note: 'ສະຖານະຈ່າຍ']
  Paid int [not null, default: 0, note: 'ຈ່າຍແລ້ວ']
  Owe int [not null, default: 0, note: 'ຄ້າງຈ່າຍ']
  isOwe bit [not null, default: 0, note: 'ສະຖານະຄ້າງຈ່າຍ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນລົງທະບຽນ'
}

Table Payment {
  PaymentID int [pk, increment, note: 'ລະຫັດຊຳລະຄ່າຮຽນ']
  RegisterID varchar(10) [not null, ref: > Register.Register_ID, note: 'ລະຫັດລົງທະບຽນ']
  UserID varchar(10) [not null, ref: > Users.UserID, note: 'ລະຫັດຜູ້ໃຊ້ລະບົບ']
  PaymentDate date [not null, note: 'ວັນທີຊຳລະຄ່າຮຽນ']
  TotalCost int [not null, note: 'ຄ່າຮຽນທັງໝົດ']
  OldOwe int [not null, note: 'ຍອດຄ້າງເກົ່າ']
  Pay int [not null, note: 'ຈຳນວນຊຳລະ']
  Status varchar(50) [not null, note: 'ສະຖານະ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຊຳລະຄ່າຮຽນ'
}

Table StudentRoom {
  STR_ID int [pk, increment, note: 'ລະຫັດຈັດຫ້ອງຮຽນ']
  ClassID int [not null, ref: > Classroom.ClassID, note: 'ລະຫັດຫ້ອງຮຽນ']
  ST_ID varchar(10) [not null, ref: > Student.ST_ID, note: 'ລະຫັດນັກຮຽນ']
  Status varchar(30) [not null, note: 'ສະຖານະການຮຽນ']
  RegisterID varchar(10) [not null, ref: > Register.Register_ID, note: 'ລະຫັດລົງທະບຽນ']
  Year varchar(20) [not null, note: 'ສົກຮຽນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນນັກຮຽນປະຈຳຫ້ອງ'
}

Table Score {
  ScoreID int [pk, increment, note: 'ລະຫັດຄະແນນ']
  ST_ID varchar(10) [not null, ref: > Student.ST_ID, note: 'ລະຫັດນັກຮຽນ']
  ClassID int [not null, ref: > Classroom.ClassID, note: 'ລະຫັດຫ້ອງຮຽນ']
  SubjectID varchar(10) [not null, ref: > Subjects.SubjectID, note: 'ລະຫັດວິຊາ']
  Year varchar(20) [not null, note: 'ປີຮຽນ']
  Month varchar(20) [not null, note: 'ເດືອນ/ພາກຮຽນ']
  Score float [not null, note: 'ຄະແນນ']
  isDelete bit [not null, default: 0, note: 'ສະຖານະການລົບ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຄະແນນ'
}

Table Track {
  TrackID int [pk, increment, note: 'ລະຫັດຕິດຕາມ']
  ST_ID varchar(10) [not null, ref: > Student.ST_ID, note: 'ລະຫັດນັກຮຽນ']
  ClassID int [not null, ref: > Classroom.ClassID, note: 'ລະຫັດຫ້ອງຮຽນ']
  UserID varchar(10) [not null, ref: > Users.UserID, note: 'ລະຫັດຜູ້ບັນທຶກ']
  Year varchar(20) [not null, note: 'ສົກຮຽນ']
  Month varchar(50) [not null, note: 'ເດືອນ']
  AbsentAmount int [not null, default: 0, note: 'ຈຳນວນວັນຂາດ']
  ReasomAmount int [not null, default: 0, note: 'ຈຳນວນເຫດຜົນ']
  Note: 'ຕາຕະລາງຂໍ້ມູນຕິດຕາມນັກຮຽນຂາດ'
}
```
