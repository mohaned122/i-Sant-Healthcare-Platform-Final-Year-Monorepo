import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { journaleAdminComponent } from './journaleAdmin.component';

@NgModule({
    imports: [RouterModule.forChild([
        { path: '', component: journaleAdminComponent }
    ])],
    exports: [RouterModule]
})
export class journaleAdminRoutingModule { }
