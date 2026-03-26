import { Injectable, signal } from '@angular/core';
import { Toast } from '../../models/toast.model';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private counter = 0;
  toasts = signal<Toast[]>([]);

  show(message: string, type: 'success' | 'error' | 'info' = 'success'): void {
    const icons = {
      success: 'fa-circle-check',
      error: 'fa-circle-xmark',
      info: 'fa-circle-info'
    };

    const toast: Toast = {
      id: this.counter++,
      message,
      type,
      icon: icons[type]
    };

    this.toasts.update(t => [...t, toast]);
    setTimeout(() => this.remove(toast.id), 3000);
  }

  remove(id: number): void {
    this.toasts.update(t => t.filter(toast => toast.id !== id));
  }
}