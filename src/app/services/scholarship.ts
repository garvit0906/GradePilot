import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class ScholarshipService {

  

  getScholarships(){
return [
{
title:"Global Scholars Program",
country:"USA",
stream:"Business",
level:"UG",
amount:50000,
deadline:"July"
},
{
title:"UK Excellence Award",
country:"UK",
stream:"Law",
level:"PG",
amount:30000,
deadline:"August"
},
{
title:"Canadian Merit Scholarship",
country:"Canada",
stream:"STEM",
level:"UG",
amount:30000,
deadline:"June"
},
{
title:"Germany Research Grant",
country:"Germany",
stream:"STEM",
level:"PhD",
amount:45000,
deadline:"May"
},
{
title:"France Academic Award",
country:"France",
stream:"Business",
level:"PG",
amount:20000,
deadline:"April"
},
{
title:"STEM Innovators Grant",
country:"USA",
stream:"STEM",
level:"UG",
amount:40000,
deadline:"September"
}
];
}

}