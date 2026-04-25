import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  usuario: string = '';
  password: string = '';

   login() {
     if (this.usuario === '' || this.password === '') {
      alert('Por favor complete todos los campos');
    } else {
      alert('Se procederá a validar las credenciales');
    }
  }

}
