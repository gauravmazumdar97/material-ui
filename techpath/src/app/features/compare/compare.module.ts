import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../shared/shared.module';
import { CompareRoutingModule } from './compare-routing.module';
import { CompareComponent } from './compare.component';

@NgModule({
  declarations: [CompareComponent],
  imports: [CommonModule, SharedModule, CompareRoutingModule],
})
export class CompareModule {}
