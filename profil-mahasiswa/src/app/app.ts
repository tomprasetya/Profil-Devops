import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  nama: string = 'I Putu Tommy Prasetya';
  nim: string = '42330019';
  fotoUrl: string = 'assets/tommy.jpg'; // Ganti dengan link atau lokasi gambar kamu

  tampilkanAlert() {
    alert(`Halo, ${this.nama}`);
  }
}
