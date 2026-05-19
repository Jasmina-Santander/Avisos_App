import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'mis-avisos',
    pathMatch: 'full'
  },
  {
    path: 'mis-avisos',
    loadChildren: () =>
      import('./pages/mis-avisos/mis-avisos.module').then(
        m => m.MisAvisosPageModule
      )
  },
  {
    path: 'crear-aviso',
    loadChildren: () =>
      import('./pages/crear-aviso/crear-aviso.module').then(
        m => m.CrearAvisoPageModule
      )
  },
  {
    path: 'detalle-aviso',
    loadChildren: () => import('./pages/detalle-aviso/detalle-aviso.module').then( m => m.DetalleAvisoPageModule)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
