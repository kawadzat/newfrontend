import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-itaudit',
  templateUrl: './itaudit.component.html',
  styleUrls: ['./itaudit.component.css']
})
export class ItauditComponent {
  constructor(private router: Router){}
  onLogOut(){
    localStorage.clear()
  }
  goback(){
   this.router.navigateByUrl('/Dashboard')
  }
}
