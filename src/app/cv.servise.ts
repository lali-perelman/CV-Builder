import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CvService {
  cvData = {
    personalDetails: {
      fullName: '',
      email: '',
      phone: '',
      summary: ''
    },
    education: [] as any[],
  };


  constructor() { }

  setPersonalDetails(details: any) {
    this.cvData.personalDetails = details;
  }

setEducation(educationData: any[]) {
    this.cvData.education = educationData;
  }
}
