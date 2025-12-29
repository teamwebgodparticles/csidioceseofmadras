import { Component, OnInit, OnDestroy } from '@angular/core';
import DataTable from 'datatables.net-dt';
import 'datatables.net-responsive-dt';
import { ChurchesService } from 'src/app/services/churches.service';

@Component({
    selector: 'app-churches',
    templateUrl: './churches.component.html',
    styleUrls: ['./churches.component.css']
})
export class ChurchesComponent implements OnInit, OnDestroy {
    areas: string[] = [];
    filteredChurches: any[] = [];
    selectedArea: string = 'All';
    churches: any[] = [];
    loading = true;
    table: any;
    constructor(private ChurchesService: ChurchesService) { }
    ngOnInit(): void {
        this.loadChurches();
    }
    loadChurches(): void {
        this.ChurchesService.getChurch().subscribe({
            next: (res) => {
                if (res.status) {
                    this.churches = res.data;

                    // Extract unique areas
                    this.areas = [
                        'All',
                        ...Array.from(new Set(this.churches.map(c => c.area))).filter(a => a)
                    ];

                    this.filterByArea('All');
                    this.loading = false;
                } else {
                    this.loading = false;
                }
            },
            error: () => {
                this.loading = false;
            }
        });
    }
    filterByArea(area: string): void {
        this.selectedArea = area;

        if (this.table) {
            this.table.destroy();
        }

        this.filteredChurches =
            area === 'All'
                ? this.churches
                : this.churches.filter(c => c.area === area);

        setTimeout(() => {
            this.initDataTable();
        }, 0);
    }
    initDataTable() {
        if (this.table) {
            this.table.destroy();
        }
    }
    ngOnDestroy(): void {
        if (this.table) {
            this.table.destroy();
        }
    }
}