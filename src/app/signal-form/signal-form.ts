import { Component, signal } from '@angular/core';
import { form, required, FormField, minLength, submit } from '@angular/forms/signals';
import { SignalFormControl } from '@angular/forms/signals/compat';

@Component({
  selector: 'app-signal-form',
  imports: [FormField],
  templateUrl: './signal-form.html',
  styleUrl: './signal-form.css',
})
export class SignalForm {

  private userModel = signal({ username: '' });

  // 2. Define the form configuration with validation schemas
  protected userForm = form(this.userModel, (schemaPath) => {
    required(schemaPath.username, { message: 'UserName is required' }),
      minLength(schemaPath.username, 5, {
        message: 'You have to enter minimum of 5 charecters'
      });
  });

  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.userForm, async () => {
      // Runs automatically after validating and marking all fields as touched
      console.log('Form is valid! Sending:', this.userModel());
    });
  }
}