import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, Routes } from '@angular/router';
import { CvService } from '../cv.servise';

//בחרתי פה להשתמשTemplate Driven Forms  כיוון שזהו טופס לא מקונן,ללא ולדציות מסובכות..
//וללא FromArray 
@Component({
  selector: 'app-personal-details-form',
  imports: [FormsModule],
  templateUrl: './personal-details-form.html',
  styleUrl: './personal-details-form.css',
})
export class PersonalDetailsForm {
  constructor(private router: Router, private cvService: CvService) { }
  details = {
    fullName: '',   
    email: '',   
    phone: '', 
    summary: ''    
  };
  ngOnInit() {
    this.details = { ...this.cvService.cvData.personalDetails };
  }
  onSubmit(personalForm: FormsModule) {
      this.cvService.setPersonalDetails(this.details);
      this.router.navigate(['/education']);
  
  }
}
