import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { BishopInMadrasComponent } from './pages/bishop-in-madras/bishop-in-madras.component';
import { EducationalInstitutionsComponent } from './pages/educational-institutions/educational-institutions.component';
import { AboutDioceseComponent } from './pages/about-diocese/about-diocese.component';
import { ChurchesComponent } from './pages/churches/churches.component';
import { ImpactOurCommunityComponent } from './pages/impact-our-community/impact-our-community.component';
import { DiocesanLiturgyComponent } from './pages/diocesan-liturgy/diocesan-liturgy.component';
import { MedicalInstitutionsComponent } from './pages/medical-institutions/medical-institutions.component';
import { LifeEventsComponent } from './pages/life-events/life-events.component';
import { GrowingInFaithComponent } from './pages/growing-in-faith/growing-in-faith.component';
import { MusicArtCultureComponent } from './pages/music-art-culture/music-art-culture.component';
import { EcumenismComponent } from './pages/ecumenism/ecumenism.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about-diocese', component: AboutDioceseComponent },
  { path: 'bishop-in-madras', component: BishopInMadrasComponent },
  { path: 'churches', component: ChurchesComponent },
  { path: 'educational-institutions', component: EducationalInstitutionsComponent },
  { path: 'impact-our-community', component: ImpactOurCommunityComponent },
  { path: 'diocesan-liturgy', component: DiocesanLiturgyComponent },
  { path: 'medical-institutions', component: MedicalInstitutionsComponent },
  { path: 'life-events', component: LifeEventsComponent },
  { path: 'growing-in-faith', component: GrowingInFaithComponent },
  { path: 'music-art-culture', component: MusicArtCultureComponent },
  { path: 'ecumenism', component: EcumenismComponent }, 
  { path: '**', redirectTo: 'home' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
