import { Component } from '@angular/core';
import { HeroSection } from '../components/hero-section/hero-section';

@Component({
  selector: 'app-public-page',
  imports: [HeroSection],
  templateUrl: './public-page.html',
  styleUrl: './public-page.scss',
})
export class PublicPage {}
