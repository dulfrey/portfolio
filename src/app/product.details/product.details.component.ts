import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProyectsService } from '../../services/proyects.service';

@Component({
  standalone: false,
  selector: 'app-product.details',
  templateUrl: './product.details.component.html',
  styleUrls: ['./product.details.component.sass']
})
export class ProductDetailsComponent implements OnInit {
  
  proyect: any;
  constructor(private route: ActivatedRoute,private proyectService: ProyectsService, private cdr: ChangeDetectorRef) {
    window.scroll(0,0);
    const id = this.route.snapshot.paramMap.get('id')
    console.log(this.route.snapshot.paramMap.get('id'));
    this.proyectService.getProyectById(id).then(value=>{
      console.log(value)
      this.proyect = value;
      this.cdr.markForCheck();
    }).catch(error=>{
      console.log(error)
    });
   }

  ngOnInit() {
    
  }

}
