import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BusinessCardService } from '../../services/business-card.service';

@Component({
  selector: 'app-business-card-form',
  templateUrl: './business-card-form.component.html'
})
export class BusinessCardFormComponent {
  cardForm: FormGroup;
  imagePreview: string | null = null;

  constructor(private fb: FormBuilder, private service: BusinessCardService) {
this.cardForm = this.fb.group({
  name: ['', Validators.required],
  gender: ['', Validators.required],
  dateOfBirth: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]],
  phone: ['', Validators.required],
  address: ['', Validators.required],
  photoBase64: ['']
});

  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
      this.cardForm.patchValue({ photoBase64: reader.result });
    };
    reader.readAsDataURL(file);
  }

onSubmit() {
  if (this.cardForm.invalid) {
    this.cardForm.markAllAsTouched();
    return;
  }

  this.service.create(this.cardForm.value).subscribe({
    next: () => alert('Business card created successfully'),
    error: (err: any) => alert(err.error)
  });
}


}
