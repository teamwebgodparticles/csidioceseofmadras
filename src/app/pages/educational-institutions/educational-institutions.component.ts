import { Component, OnInit, OnDestroy } from '@angular/core';
import { InstitutionService } from 'src/app/services/institution.service';
import DataTable from 'datatables.net-dt';
import 'datatables.net-responsive-dt';

@Component({
  selector: 'app-educational-institutions',
  templateUrl: './educational-institutions.component.html',
  styleUrls: ['./educational-institutions.component.css'] // Your custom CSS stays here
})
export class EducationalInstitutionsComponent implements OnInit, OnDestroy {

  institutions: any[] = [];
  loading = true;
  table: any;

  constructor(private institutionService: InstitutionService) { }

  ngOnInit(): void {
    this.loadInstitutions();
  }

  loadInstitutions(): void {
    this.institutionService.getInstitutions().subscribe({
      next: (res) => {
        if (res.status) {
          this.institutions = res.data;
          this.loading = false;

          // CRITICAL: Wait for Angular to render the *ngFor rows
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

    this.table = new DataTable('#institutionTable', {
      responsive: true,
      pagingType: 'full_numbers',
      pageLength: 10,
      ordering: false
    });
  }

  ngOnDestroy(): void {
    if (this.table) {
      this.table.destroy();
    }
  }
}