export interface Attendance{
  id?:number;
  todayDate: string;
  checkInTime: string;
  checkOutTime: string;
  totalHours:number;
  approvalStatus: string;
}
