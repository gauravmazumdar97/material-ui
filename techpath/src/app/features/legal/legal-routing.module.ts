import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { PrivacyComponent } from './privacy.component';
import { TermsComponent } from './terms.component';

const routes: Routes = [
  {
    path: 'privacy',
    component: PrivacyComponent,
    title: 'Privacy Policy • TechPath',
  },
  {
    path: 'terms',
    component: TermsComponent,
    title: 'Terms of Service • TechPath',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LegalRoutingModule {}
