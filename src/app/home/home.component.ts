import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProyectsService } from '../../services/proyects.service';

  
@Component({
  standalone: false,
  selector: 'app-home',

  templateUrl: './home.component.html',
  styleUrls: ['./home.component.sass']
})
export class HomeComponent implements OnInit {
  proyects: any;
   container:any;
   
  constructor(private proyectsServ: ProyectsService, private cdr: ChangeDetectorRef) { 
    this.proyectsServ.proyectsData$.subscribe(prycts =>{
      console.log(prycts)
      this.proyects = prycts;
      this.cdr.markForCheck();
    })
    
  }
  
  ngOnInit() {
    this.proyectsServ.getproyects();
    
  }


}
