import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatToolbarModule } from '@angular/material/toolbar';
import { LucideAngularModule, ArrowRight, Brain, Calendar, Cloud, Code, Cpu, Database, Github, Layers, Linkedin, Mail, Menu, Moon, Search, Shield, Sparkles, Sun, TrendingUp, Twitter, Users, X } from 'lucide-angular';

import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { CareerCardComponent } from './components/career-card/career-card.component';
import { FeatureCardComponent } from './components/feature-card/feature-card.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { WhyChooseSectionComponent } from './components/why-choose-section/why-choose-section.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';

@NgModule({
  declarations: [
    NavbarComponent,
    FooterComponent,
    CareerCardComponent,
    FeatureCardComponent,
    HeroSectionComponent,
    WhyChooseSectionComponent,
    SearchBarComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatInputModule,
    MatToolbarModule,
    LucideAngularModule.pick({
      Search,
      ArrowRight,
      TrendingUp,
      Layers,
      Sparkles,
      Users,
      Cpu,
      Shield,
      Cloud,
      Database,
      Brain,
      Code,
      Github,
      Twitter,
      Linkedin,
      Mail,
      Calendar,
      Sun,
      Moon,
      Menu,
      X,
    }),
  ],
  exports: [
    NavbarComponent,
    FooterComponent,
    CareerCardComponent,
    FeatureCardComponent,
    HeroSectionComponent,
    WhyChooseSectionComponent,
    SearchBarComponent,
    ReactiveFormsModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule,
    MatInputModule,
    MatToolbarModule,
    LucideAngularModule,
  ],
})
export class SharedModule {}
