import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../demo/service/auth.service";

export const patientGuard: CanActivateFn = (route, state) => {
    if(inject(AuthService).isPatient())
        return true;
    else
        inject(Router).navigate( ['/auth/access'])
    return false;
};
