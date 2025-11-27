import { Component, OnInit } from '@angular/core';
import { NgxTypedJsModule } from 'ngx-typed-js';

import AOS from 'aos';
import 'aos/dist/aos.css';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-component',
  imports: [NgxTypedJsModule, RouterLink],
  templateUrl: './landing-component.html',
  styleUrl: './landing-component.scss',
})
export class LandingComponent implements OnInit {
  ngOnInit(): void {
    AOS.init({
      duration: 1000, // animation speed
      once: false, // only animate once on scroll
    });
  }
}
