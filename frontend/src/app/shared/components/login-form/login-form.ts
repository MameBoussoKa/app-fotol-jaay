import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-form',
  imports: [FormsModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.css',
})
export class LoginForm {
  @Input() isLoading = false;
  @Output() login = new EventEmitter<{ email: string; password: string }>();

  email: string = '';
  password: string = '';

  onSubmit() {
    if (!this.isLoading) {
      this.login.emit({ email: this.email, password: this.password });
    }
  }
}
