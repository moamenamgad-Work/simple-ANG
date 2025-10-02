import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css'],
})
export class Portfolio {
  items = [
    '/images/prot/img1.jpg',
    '/images/prot/img2.jpg',
    '/images/prot/img3.jpg',
    '/images/prot/img4.jpg',
    '/images/prot/img5.jpg',
    '/images/prot/img6.jpg',
  ];

  lightBoxVisible = false;
  currentIndex: number = 0;

  openLightBox(index: number) {
    this.currentIndex = index;
    this.lightBoxVisible = true;
  }

  closeLightBox() {
    this.lightBoxVisible = false;
  }

  nextImage() {
    this.slide(1);
  }

  prevImage() {
    this.slide(-1);
  }

  slide(step: number) {
    this.currentIndex = (this.currentIndex + step + this.items.length) % this.items.length;
  }

  onOutsideClick(event: MouseEvent) {
    this.closeLightBox();
  }

  @HostListener('window:keyup', ['$event'])
  onKeyUp(event: KeyboardEvent) {
    if (!this.lightBoxVisible) return;

    switch (event.key) {
      case 'ArrowRight':
        this.nextImage();
        break;
      case 'ArrowLeft':
        this.prevImage();
        break;
      case 'Escape':
        this.closeLightBox();
        break;
    }
  }
}
