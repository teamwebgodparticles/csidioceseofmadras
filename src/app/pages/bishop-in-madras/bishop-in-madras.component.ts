import { Component, OnInit, OnDestroy } from '@angular/core';
import { ItineraryService } from 'src/app/services/itinerary.service';
import DataTable from 'datatables.net-dt';
import 'datatables.net-responsive-dt';


@Component({
  selector: 'app-bishop-in-madras',
  templateUrl: './bishop-in-madras.component.html',
  styleUrls: ['./bishop-in-madras.component.css']
})
export class BishopInMadrasComponent implements OnInit, OnDestroy {

  itinerary: any[] = [];
  loading = true;
  table: any;

  constructor(private itineraryService: ItineraryService) { }
  ngOnInit(): void {
    this.loadItinerary();
  }

  loadItinerary(): void {
    this.itineraryService.getItinerary().subscribe({
      next: (res) => {
        if (res.status) {
          this.itinerary = res.data;
          this.loading = false;
          setTimeout(() => {
            this.initDataTable();
          }, 1);
        } else {
          this.loading = false;
        }
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  initDataTable() {
    if (this.table) {
      this.table.destroy();
    }

    this.table = new DataTable('#itineraryTable', {
      responsive: true,
      pagingType: 'full_numbers',
      pageLength: 10,
      ordering: false,
      searching: false,
      lengthChange: false,
    });
  }

  ngOnDestroy(): void {
    if (this.table) {
      this.table.destroy();
    }
  }
}
