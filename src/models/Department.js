const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Department",
  tableName: "departments",
  columns: {
    id: {
      type: "int",
      primary: true,
      generated: true,
    },
    name: {
      type: "varchar",
      length: 100,
      nullable: false,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    employees: {
      type: "one-to-many",
      target: "Employee",
      inverseSide: "department",
    },
  },
});
