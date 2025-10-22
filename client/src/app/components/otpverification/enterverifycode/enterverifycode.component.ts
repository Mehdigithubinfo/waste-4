import {
  Component,
  AfterViewInit,
  QueryList,
  ViewChildren,
  ElementRef,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { VerifyComponent } from '../verify/verify.component';
import { RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-enterverifycode',
  imports: [MatIconModule, VerifyComponent, RouterLink, RouterModule],
  templateUrl: './enterverifycode.component.html',
  styleUrls: ['./enterverifycode.component.scss'],
})
export class enterverifycodeComponent implements AfterViewInit {
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef<HTMLInputElement>>;

  ngAfterViewInit(): void {
    const inputs = this.otpInputs.toArray();

    inputs.forEach((input, index) => {
      input.nativeElement.addEventListener('input', () => {
        if (
          input.nativeElement.value.length === 1 &&
          index < inputs.length - 1
        ) {
          inputs[index + 1].nativeElement.focus();
        }
      });

      input.nativeElement.addEventListener('keydown', (e: KeyboardEvent) => {
        if (
          e.key === 'Backspace' &&
          input.nativeElement.value === '' &&
          index > 0
        ) {
          inputs[index - 1].nativeElement.focus();
        }
      });
    });
  }
}
