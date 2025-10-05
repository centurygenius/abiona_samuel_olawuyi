const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Employee",
  tableName: "employees",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    name: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    email: {
      type: "varchar",
      unique: true,
      length: 150,
      nullable: false,
    },
    departmentId: {
      type: "int",
      nullable: false,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    department: {
      type: "many-to-one",
      target: "Department", // refers to Department entity
      joinColumn: { name: "departmentId" },
      onDelete: "CASCADE",
    },
    leaveRequests: {
      type: "one-to-many",
      target: "LeaveRequest",
      inverseSide: "employee",
    },
  },
});
