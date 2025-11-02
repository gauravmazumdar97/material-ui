import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../shared/shared.module';
import { LegalRoutingModule } from './legal-routing.module';
import { PrivacyComponent } from './privacy.component';
import { TermsComponent } from './terms.component';

@NgModule({
  declarations: [PrivacyComponent, TermsComponent],
  imports: [CommonModule, SharedModule, LegalRoutingModule],
})
export class LegalModule {}
