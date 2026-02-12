import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'practice';
  number=0

  count(value:string){
    if (value == 'minus') {
      this.number=this.number-1;
    } else {
      if (value == 'plus') {
        this.number=this.number+1;
      } else {
        if(value == 'reset'){
          this.number=0;
        }

      }

    }
  }


}
