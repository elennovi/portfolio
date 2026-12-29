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
    window.open('https://www.figma.com/proto/H51Bv0zaj9iqLQzAe9p8Rp/Portfolio?node-id=1-2&viewport=338%2C219%2C0.25&t=ZiaMYt6ALePTs23H-1&scaling=contain&content-scaling=responsive', '_blank', 'noopener,noreferrer');
  }
}
