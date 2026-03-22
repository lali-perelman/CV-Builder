import { Routes } from '@angular/router';
import { PersonalDetailsForm } from './personal-details-form/personal-details-form';
import { EducationForm } from './education-form/education-form';        
import { Resume } from './resume/resume';
export const routes: Routes = [
   { path:'' , redirectTo: 'personal-details', pathMatch: 'full' },
   { path: 'personal-details', component: PersonalDetailsForm },
   {path: 'education', component: EducationForm },
   { path: 'resume', component: Resume },
   { path: '**', redirectTo: 'personal-details' }
];
