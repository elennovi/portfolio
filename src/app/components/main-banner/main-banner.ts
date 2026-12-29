import { Component } from '@angular/core';
import { AnimationItem } from 'lottie-web';
import { LottieComponent } from 'ngx-lottie';
import { Button } from '../core/button/button';

@Component({
  selector: 'app-main-banner',
  imports: [LottieComponent, Button],
  templateUrl: './main-banner.html',
  styleUrl: './main-banner.scss',
})
export class MainBanner {
  onButtonClicked(): void {
    window.open('https://www.figma.com/proto/H51Bv0zaj9iqLQzAe9p8Rp/Portfolio?node-id=64-326&viewport=339%2C-691%2C0.12&t=JGKzUVrIh3UQSSlV-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=64%3A1117&page-id=0%3A1', '_blank', 'noopener,noreferrer');
  }
}
