import { NgModule } from '@angular/core';


import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; 

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HomeComponent } from './pages/home/home.component';
import { BishopInMadrasComponent } from './pages/bishop-in-madras/bishop-in-madras.component';
import { EducationalInstitutionsComponent } from './pages/educational-institutions/educational-institutions.component';
import { AboutDioceseComponent } from './pages/about-diocese/about-diocese.component';
import { ImpactOurCommunityComponent } from './pages/impact-our-community/impact-our-community.component';
import { DiocesanLiturgyComponent } from './pages/diocesan-liturgy/diocesan-liturgy.component';
import { ChurchesComponent } from './pages/churches/churches.component';
import { MedicalInstitutionsComponent } from './pages/medical-institutions/medical-institutions.component';
import { LifeEventsComponent } from './pages/life-events/life-events.component';
import { GrowingInFaithComponent } from './pages/growing-in-faith/growing-in-faith.component';
import { MusicArtCultureComponent } from './pages/music-art-culture/music-art-culture.component';
import { EcumenismComponent } from './pages/ecumenism/ecumenism.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    BishopInMadrasComponent,
    EducationalInstitutionsComponent,
    AboutDioceseComponent,
    ImpactOurCommunityComponent,
    DiocesanLiturgyComponent,
    ChurchesComponent,
    MedicalInstitutionsComponent,
    LifeEventsComponent,
    GrowingInFaithComponent,
    MusicArtCultureComponent,
    EcumenismComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
