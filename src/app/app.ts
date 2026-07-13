import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Servicio {
  emoji: string;
  titulo: string;
  descripcion: string;
}

interface Reserva {
  // Dueño
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  ownerAddress: string;
  emergencyContact: string;
  // Perro
  dogName: string;
  dogBreed: string;
  dogAge: string;
  dogWeight: string;
  dogSex: string;
  dogSize: string;
  dogNeutered: string;
  dogChip: string;
  // Salud
  vaccines: string;
  deworming: string;
  vetClinic: string;
  allergies: string;
  conditions: string;
  medication: string;
  // Alimentación
  foodType: string;
  foodTimes: string;
  foodDetails: string;
  bringFood: string;
  // Comportamiento
  withDogs: string;
  withPeople: string;
  traits: string[];
  aggression: string;
  energy: string;
  commands: string;
  // Estancia
  service: string;
  dogCount: string;
  startDate: string;
  endDate: string;
  belongings: string;
  referral: string;
  notes: string;
  consent: boolean;
}

function reservaVacia(): Reserva {
  return {
    ownerName: '', ownerPhone: '', ownerEmail: '', ownerAddress: '', emergencyContact: '',
    dogName: '', dogBreed: '', dogAge: '', dogWeight: '', dogSex: '', dogSize: '',
    dogNeutered: '', dogChip: '',
    vaccines: '', deworming: '', vetClinic: '', allergies: '', conditions: '', medication: '',
    foodType: '', foodTimes: '', foodDetails: '', bringFood: '',
    withDogs: '', withPeople: '', traits: [], aggression: '', energy: '', commands: '',
    service: '', dogCount: '1', startDate: '', endDate: '', belongings: '', referral: '',
    notes: '', consent: false,
  };
}

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('We Will Dog You');

  protected readonly servicios: Servicio[] = [
    { emoji: '🏡', titulo: 'Guardería de día', descripcion: 'Un espacio seguro y divertido donde tu perro juega y socializa mientras trabajas.' },
    { emoji: '🌙', titulo: 'Alojamiento nocturno', descripcion: 'Estancias de una o varias noches con supervisión 24 horas y camas cómodas.' },
    { emoji: '🦮', titulo: 'Paseos diarios', descripcion: 'Paseos individuales o en grupo adaptados a la energía y edad de tu perro.' },
    { emoji: '🎓', titulo: 'Adiestramiento', descripcion: 'Educación en positivo con adiestradores certificados para mejorar la convivencia.' },
    { emoji: '✂️', titulo: 'Peluquería canina', descripcion: 'Baño, corte y cuidado del pelaje para que salga guapísimo y relajado.' },
    { emoji: '🩺', titulo: 'Atención veterinaria', descripcion: 'Convenio con clínica veterinaria para cualquier imprevisto durante la estancia.' },
  ];

  protected readonly ventajas: Servicio[] = [
    { emoji: '❤️', titulo: 'Trato personalizado', descripcion: 'Cada perro es único y adaptamos el cuidado a su carácter y necesidades.' },
    { emoji: '📸', titulo: 'Fotos diarias', descripcion: 'Te enviamos fotos y vídeos para que veas lo feliz que está tu peludo.' },
    { emoji: '🛡️', titulo: 'Instalaciones seguras', descripcion: 'Espacios vallados, climatizados y desinfectados a diario.' },
  ];

  protected readonly galeria = [
    { src: 'img/dog1.jpg', alt: 'Golden retriever feliz en el jardín' },
    { src: 'img/dog2.jpg', alt: 'Labrador jugando' },
    { src: 'img/dog3.jpg', alt: 'Husky siberiano' },
    { src: 'img/dog4.jpg', alt: 'Corgi paseando' },
    { src: 'img/dog5.jpg', alt: 'Beagle curioso' },
    { src: 'img/dog6.jpg', alt: 'Carlino descansando' },
    { src: 'img/dog7.jpg', alt: 'Samoyedo blanco' },
    { src: 'img/dog8.jpg', alt: 'Pastor australiano al aire libre' },
    { src: 'img/dog9.jpg', alt: 'Rottweiler atento' },
    { src: 'img/dog10.jpg', alt: 'Chihuahua pequeño' },
  ];

  protected readonly caracteristicas = [
    'Nervioso o ansioso', 'Ladra mucho', 'Tiende a escaparse',
    'Miedo a ruidos', 'Protector con la comida', 'Muerde o destroza objetos',
  ];

  protected reserva = reservaVacia();
  protected enviado = signal(false);

  toggleTrait(valor: string, checked: boolean): void {
    const set = new Set(this.reserva.traits);
    checked ? set.add(valor) : set.delete(valor);
    this.reserva.traits = Array.from(set);
  }

  onSubmit(form: { valid: boolean | null }): void {
    if (!form.valid) return;
    console.log('Datos de la reserva:', this.reserva);
    this.enviado.set(true);
    this.reserva = reservaVacia();
    setTimeout(() => document.getElementById('successMsg')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    setTimeout(() => this.enviado.set(false), 9000);
  }
}
