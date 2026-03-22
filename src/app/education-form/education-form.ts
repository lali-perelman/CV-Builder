// education-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { CvService } from '../cv.servise';
import { Router } from '@angular/router';

/**
 * בחרתי להשתמש ב-Reactive Forms עבור טופס ההשכלה מהסיבות הבאות:
 * 1. הטופס דינאמי ודורש הוספה/הסרה של פריטים (FormArray).
 * 2. נדרשת ולידציה מורכבת התלויה בערכים של שדות אחרים (למשל תאריך סיום שתלוי בסטטוס).
 * 3. שליטה מלאה על מצב הטופס מה-TS.
 */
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
      educationItems: this.fb.array([], [Validators.required]) // לפחות פריט אחד חובה [cite: 65]
    });
    this.addEducationItem(); // הוספת פריט ראשון כברירת מחדל
  }

  get educationItems() {
    return this.educationForm.get('educationItems') as FormArray;
  }

  // יצירת פריט השכלה חדש
  createEducationItem(): FormGroup {
    const group = this.fb.group({
      institution: ['', Validators.required],
      degree: ['', Validators.required],
      field: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: [''],
      status: ['סיימתי', Validators.required],
      average: [null, [Validators.required, Validators.min(0), Validators.max(100)]], // [cite: 69]
      isExcellence: [false],
      description: ['', Validators.required],
      courses: this.fb.array([], [Validators.required]) // לפחות קורס אחד חובה [cite: 66]
    }, { validators: this.dateComparisonValidator });

    // האזנה לשינוי סטטוס לעדכון ולידציית תאריך סיום 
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

  // ולידציה מותאמת אישית: תאריך סיום מאוחר מתאריך התחלה [cite: 70]
  dateComparisonValidator(control: AbstractControl): ValidationErrors | null {
    const start = control.get('startDate')?.value;
    const end = control.get('endDate')?.value;
    const status = control.get('status')?.value;
    if (status !== 'לומדת כרגע' && start && end && new Date(end) <= new Date(start)) {
      return { dateError: true };
    }
    return null;
  }

  // ניהול פריטי השכלה
  addEducationItem() {
    const newItem = this.createEducationItem();
    this.educationItems.push(newItem);
    this.addCourse(this.educationItems.length - 1); // הוספת קורס ראשון אוטומטית
  }

  removeEducationItem(index: number) {
    this.educationItems.removeAt(index);
  }

  // ניהול קורסים דינאמיים בתוך פריט השכלה [cite: 64]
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
