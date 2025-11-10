import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { BusinessCardService } from '../../services/business-card.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-business-card-list',
  templateUrl: './business-card-list.component.html',
  styleUrls: ['./business-card-list.component.css'],
  encapsulation: ViewEncapsulation.None
})

export class BusinessCardListComponent implements OnInit {
  env = environment;
  cards: any[] = [];
  filter = { name: '', email: '' };

  constructor(private service: BusinessCardService) {}

  ngOnInit() {
    this.loadCards();
  }

  loadCards() {
    this.service.getFiltered(this.filter).subscribe(res => this.cards = res);
  }

  deleteCard(id: number) {
    if (confirm('Delete this card?')) {
      this.service.delete(id).subscribe(() => this.loadCards());
    }
  }
}
