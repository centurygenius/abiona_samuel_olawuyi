const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "LeaveRequest",
  tableName: "leave_requests",
  columns: {
    id: {
      type: "uuid",
      primary: true,
      generated: "uuid",
    },
    employeeId: {
      type: "uuid",
      nullable: false,
    },
    startDate: {
      type: "date",
      nullable: false,
    },
    endDate: {
      type: "date",
      nullable: false,
    },
    status: {
      type: "enum",
      enum: ["PENDING", "APPROVED", "REJECTED", "PENDING_APPROVAL"],
      default: "PENDING",
    },
    idempotencyKey: {
      type: "varchar",
      nullable: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    employee: {
      type: "many-to-one",
      target: "Employee", // refers to Employee entity name
      joinColumn: { name: "employeeId" },
      onDelete: "CASCADE",
    },
  },
});
