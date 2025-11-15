import { Routes } from '@angular/router';
import {AddEmployee} from './components/add-employee/add-employee';
import {ViewEmployee} from './components/view-employee/view-employee';
import {ViewLeave} from './components/view-leave/view-leave';
import {AddLeave} from './components/add-leave/add-leave';
import {AddAttendance} from './components/add-attendance/add-attendance';
import {ViewAttendance} from './components/view-attendance/view-attendance';
import {ViewTask} from './components/view-task/view-task';
import {AddTask} from './components/add-task/add-task';
import {Login} from './components/login/login';
import {SignUp} from './components/sign-up/sign-up';
import {Error} from './components/error/error';
import {AuthGuard} from './guards/auth-guard-guard';
import {HomePage} from './components/home-page/home-page';
import {AdminViewAttendance} from './components/admin-view-attendance/admin-view-attendance';
import {UserEditEmployee} from './components/user-edit-employee/user-edit-employee';
import {AdminViewEmployee} from './components/admin-view-employee/admin-view-employee';
import {AdminViewTask} from './components/admin-view-task/admin-view-task';
import {UserViewAttendance} from './components/user-view-attendance/user-view-attendance';
import {AdminViewLeave} from './components/admin-view-leave/admin-view-leave';

export const routes: Routes = [
  {path:'',component:Login},
  {path:'home',component:HomePage},
  {path:'signup',component:SignUp},
  {path:'login',component:Login},
  {path:'add-employee',component:AddEmployee,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'add-employee/:id',component:AddEmployee,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'user-edit-employee/:id',component:UserEditEmployee,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'view-employee',component:ViewEmployee,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'admin-view-employee',component:AdminViewEmployee,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'add-leave',component:AddLeave,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'add-leave/:id',component:AddLeave,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'view-leave',component:ViewLeave,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'admin-view-leave',component:AdminViewLeave,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'add-attendance',component:AddAttendance,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'add-attendance/:id',component:AddAttendance,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'view-attendance',component:ViewAttendance,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'user-view-attendance',component:UserViewAttendance,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'admin-view-attendance',component:AdminViewAttendance,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'add-task',component:AddTask,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'add-task/:id',component:AddTask,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'view-task',component:ViewTask,canActivate:[AuthGuard],data:{role:'User'}},
  {path:'admin-view-task',component:AdminViewTask,canActivate:[AuthGuard],data:{role:'Admin'}},
  {path:'error',component:Error},
  {path:'**',component:Error}
];
