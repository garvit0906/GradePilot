import { Component } from '@angular/core';
import { ScholarshipService } from './services/scholarship';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],  // 👈 add this
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  scholarships:any[]=[];
  filtered:any[]=[];

  country='';
  stream='';
  level='';

  constructor(private service:ScholarshipService){}

  ngOnInit(){

    this.scholarships=this.service.getScholarships();
    this.filtered=this.scholarships;

    localStorage.setItem(
      "scholarships",
      JSON.stringify(this.scholarships)
    );
  }

  applyFilters(){

    this.filtered=this.scholarships.filter(s=>{

      return (!this.country || s.country===this.country) &&
             (!this.stream || s.stream===this.stream) &&
             (!this.level || s.level===this.level)

    })

  }

  sortByAmount(){
    this.filtered.sort((a,b)=>b.amount-a.amount)
  }

}
