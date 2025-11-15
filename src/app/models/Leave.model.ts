export interface Leave{
  id?:number;
  leaveTitle: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  appliedDate: string;
  numberOfDays: number;
}
