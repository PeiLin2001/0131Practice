import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { RouterOutlet } from "@angular/router";


@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterOutlet ],
  templateUrl: './app.component.html',
  styleUrl: './stylepractice.css'
  // styles:["h1{color:gray} button{background-color:white}"]
})
export class AppComponent {
  title = 'Homework';
  level=1;
  i=10;
  j=10;
  oi=10;
  oj=10;
  changelevel!:number|null;

  inc(){
    this.level=this.level+1
    if(this.level>1){
      this.i=(this.i)*3
      this.j=(this.j)*2
    }
  }
  dec(){

    if(this.level>1){
      this.i=(this.i) /3
      this.j=this.j / 2
      this.level=this.level-1
    }
  }

  rev(){
    this.level=1
    this.i=10
    this.j=10

  }

  cal(){


    if(this.changelevel!>=1){
      this.i = this.oi * (3 ** (this.changelevel! - 1));
      this.j = this.oj * (2 ** (this.changelevel! - 1));
      this.level=this.changelevel!;

    }
    this.changelevel=null;

  }



}
