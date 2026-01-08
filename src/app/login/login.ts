import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  email: string = '';
  password: string = '';
  emailTouched: boolean = false;
  passwordTouched: boolean = false;

  get emailRules() {
    return {
      noSpecialChars: /^[a-zA-Z0-9@.]+$/.test(this.email) && this.email.length > 0,
      validFormat: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)
    };
  }

  get passwordRules() {
    return {
      minLength: this.password.length >= 8,
      hasUppercase: /[A-Z]/.test(this.password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(this.password)
    };
  }

  get isEmailValid(): boolean {
    return this.emailRules.noSpecialChars && this.emailRules.validFormat;
  }

  get isPasswordValid(): boolean {
    return this.passwordRules.minLength && 
           this.passwordRules.hasUppercase && 
           this.passwordRules.hasSpecialChar;
  }

  get isFormValid(): boolean {
    return this.isEmailValid && this.isPasswordValid;
  }

  onEmailInput(): void {
    this.emailTouched = true;
  }

  onPasswordInput(): void {
    this.passwordTouched = true;
  }

  onSubmit(): void {
    if (this.isFormValid) {
      alert('Formulaire soumis avec succès !');
    }
  }
}