import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CvService } from '../cv.servise';
import { Router } from '@angular/router';

//השתמשתי פה בטופס //Reactive Forms//  כיוון שהטופס הזה הוא בעל קינון ולדציה מורכבת ושימוש במערך דינמי של קורסים והשכלה
@Component({
  selector: 'app-education-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './education-form.html',
  styleUrl: './education-form.css'
})
export class EducationForm implements OnInit {
  educationForm!: FormGroup;

  constructor( private router: Router, private fb: FormBuilder, private cvService: CvService) { }

  ngOnInit(): void {
    this.educationForm = this.fb.group({
      educationItems: this.fb.array([], [Validators.required]) 
    });
    this.addEducationItem();
  }

  get educationItems() {
    return this.educationForm.get('educationItems') as FormArray;
  }

  createEducationItem(): FormGroup {
    const group = this.fb.group({
      institution: ['', Validators.required],
      degree: ['', Validators.required],
      field: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      status: ['סיימתי', Validators.required],
      average: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      isExcellence: [false],
      description: ['', Validators.required],
      courses: this.fb.array([], [Validators.required]) 
    }, { validators: this.dateComparisonValidator });

    group.get('status')?.valueChanges.subscribe(status => {
      const endDateControl = group.get('endDate');
      if (status === 'לומדת כרגע') {
        endDateControl?.clearValidators();
      } else {
        endDateControl?.setValidators([Validators.required]);
      }
      endDateControl?.updateValueAndValidity();
    });

    return group;
  }

  dateComparisonValidator(control: AbstractControl): ValidationErrors | null {
    const start = control.get('startDate')?.value;
    const end = control.get('endDate')?.value;
    const status = control.get('status')?.value;
    if (status !== 'לומדת כרגע' && start && end && new Date(end) <= new Date(start)) {
      return { dateError: true };
    }
    return null;
  }

  addEducationItem() {
    const newItem = this.createEducationItem();
    this.educationItems.push(newItem);
    this.addCourse(this.educationItems.length - 1); 
  }

  removeEducationItem(index: number) {
    this.educationItems.removeAt(index);
  }

  getCourses(itemIndex: number) {
    return this.educationItems.at(itemIndex).get('courses') as FormArray;
  }

  addCourse(itemIndex: number) {
    this.getCourses(itemIndex).push(this.fb.control('', Validators.required));
  }

  removeCourse(itemIndex: number, courseIndex: number) {
    this.getCourses(itemIndex).removeAt(courseIndex);
  }

  onSubmit() {
    if (this.educationForm.valid) {
      this.cvService.setEducation(this.educationForm.value.educationItems);
      this.router.navigate(['/resume']);
    } else {
      this.educationForm.markAllAsTouched();
    }
  }
}
