import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LandingHeaderComponent } from '../landing-header-component/landing-header-component';
import { LandingFooterComponent } from '../landing-footer-component/landing-footer-component';

@Component({
  selector: 'app-landing-layout',
  imports: [RouterOutlet, LandingHeaderComponent, LandingFooterComponent],
  templateUrl: './landing-layout.html',
  styleUrl: './landing-layout.scss',
})
export class LandingLayout {}
