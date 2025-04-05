import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import {AppComponent} from './app.component';
import {TeacherDashboardComponent} from './components/teacher-dashboard/teacher-dashboard.component';
import {StudentDashboardComponent} from './components/student-dashboard/student-dashboard.component';
import {LoginComponent} from './components/login/login.component';
import {BaseComponent} from './components/base/base.component';
import {
  StudentAssignmentComponent
} from './components/student-dashboard/student-assignment/student-assignment.component';
import {StudentHomeComponent} from './components/student-dashboard/student-home/student-home.component';
import {ProfileComponent} from './components/profile/profile.component';
import {UpdateProfileComponent} from './components/profile/update-profile/update-profile.component';
import {ChangePasswordComponent} from './components/profile/change-password/change-password.component';
import {CreateClassComponent} from './components/teacher-dashboard/tbutt/create-class/create-class.component';
import {InsideClassComponent} from './components/teacher-dashboard/tmid/inside-class/inside-class.component';
import {Announcements} from './components/teacher-dashboard/tmid/inside-class/mid/announcements/announcements.component';
import {
  AssignmentComponent
} from './components/teacher-dashboard/tmid/inside-class/mid/assignment/assignment.component';

export const routes: Routes = [
  { path: '', component: BaseComponent },
  {path:'base',component:BaseComponent},
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'student-dashboard', component: StudentDashboardComponent,
    children: [
      { path: 'home', component: StudentHomeComponent },
      { path: 'assignments', component: StudentAssignmentComponent }
    ]},
  { path: 'teacher-dashboard', component: TeacherDashboardComponent },
  {path:'profile',component:ProfileComponent},
  {path:'updateProfile',component:UpdateProfileComponent},
  {path:'changePassword',component:ChangePasswordComponent},
  {path:'createClass',component:CreateClassComponent},
  {path:'insideClass',component:InsideClassComponent,
    children: [
      { path: 'announcements', component: Announcements },
      {path:'assignment',component:AssignmentComponent},
      ]
  },
];
