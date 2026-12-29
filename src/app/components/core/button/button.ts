import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) icon!: string;

  @Output() clicked: EventEmitter<void> = new EventEmitter<void>();

  protected onClick(): void {
    this.clicked.emit();
  }
}
