import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Projects } from './projects/projects';
import { ProjectDetail } from './project-detail/project-detail';
import { AiLinks } from './ai-links/ai-links';
import { CvHub } from './cv-hub/cv-hub';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'ai', component: AiLinks },
  { path: 'cv', component: CvHub },
  { path: 'projects', component: Projects },
  { path: 'project/:id', component: ProjectDetail },
  { path: 'projects/:id', component: ProjectDetail },
  { path: '**', redirectTo: '' }
];
