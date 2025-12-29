import { Component, OnInit, OnDestroy, AfterViewInit, ElementRef, NgZone } from '@angular/core';
import { ItineraryService } from 'src/app/services/itinerary.service';
import DataTable from 'datatables.net-dt';
import 'datatables.net-responsive-dt';

declare var Swiper: any;

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy, AfterViewInit {
    itinerary: any[] = [];
    loading = true;
    table: any;
    swiperInstance: any;

    constructor(
        private itineraryService: ItineraryService,
        private elementRef: ElementRef,
        private ngZone: NgZone
    ) { }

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

    ngAfterViewInit(): void {
        this.ngZone.runOutsideAngular(() => {
            setTimeout(() => {
                this.initSwiperVideoFix();
            }, 500);

        });
    }

    initSwiperVideoFix() {
        const swiperContainer = this.elementRef.nativeElement.querySelector('.swiper');
        if (swiperContainer && swiperContainer.swiper) {
            this.swiperInstance = swiperContainer.swiper;

            this.swiperInstance.on('slideChangeTransitionEnd', () => {
                this.playActiveVideo();
            });

            this.playActiveVideo();
        }
    }

    playActiveVideo() {
        const allVideos = this.elementRef.nativeElement.querySelectorAll('.swiper-slide video');
        allVideos.forEach((video: HTMLVideoElement) => {
            video.pause();
        });
        const activeSlide = this.elementRef.nativeElement.querySelector('.swiper-slide-active');
        if (activeSlide) {
            const activeVideo = activeSlide.querySelector('video');
            if (activeVideo) {
                activeVideo.currentTime = 0;
                const playPromise = activeVideo.play();
                if (playPromise !== undefined) {
                    playPromise.catch((error: any) => {
                        console.log("Auto-play prevented by browser policy", error);
                        // Ensure muted is true as a fallback, then try playing again
                        activeVideo.muted = true;
                        activeVideo.play();
                    });
                }
            }
        }
    }
    ngOnDestroy(): void {
        if (this.table) {
            this.table.destroy();
        }
        if (this.swiperInstance) {
            this.swiperInstance.off('slideChangeTransitionEnd');
        }
    }
}
