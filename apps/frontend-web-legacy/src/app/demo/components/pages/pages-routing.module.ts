import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'crud', loadChildren: () => import('./crud/crud.module').then(m => m.CrudModule) },
        { path: 'crud2', loadChildren: () => import('./crud2/crud2.module').then(m => m.Crud2Module) },
        { path: 'crud3', loadChildren: () => import('./crud3/crud3.module').then(m => m.Crud3Module) },
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class PagesRoutingModule { }
