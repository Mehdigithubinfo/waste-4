import { Component, inject } from '@angular/core';
import { MatStepperModule } from '@angular/material/stepper';
import { CdkStepperModule } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-starter',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    CdkStepperModule,
    RouterLink,
    RouterModule,
  ],
  templateUrl: './starter.component.html',
  styleUrl: './starter.component.scss',
})
export class StarterComponent {
  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  isLinear = false;
}
