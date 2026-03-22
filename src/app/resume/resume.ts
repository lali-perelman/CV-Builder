import { Component, OnInit } from '@angular/core';
import { CvService } from '../cv.servise';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-resume',
  imports: [CommonModule],
  templateUrl: './resume.html',
  styleUrl: './resume.css',
})
export class Resume implements OnInit {
    cvData: any;

  constructor(private cvService: CvService) {}

  ngOnInit(): void {
    this.cvData = this.cvService.cvData;
  }
}
