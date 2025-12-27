import { Component, OnInit } from '@angular/core';
import { AssertService } from './service/assert.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'frontend';
  constructor(private asssvc:AssertService){

   
  }
  ngOnInit(): void {
      
  }
}
