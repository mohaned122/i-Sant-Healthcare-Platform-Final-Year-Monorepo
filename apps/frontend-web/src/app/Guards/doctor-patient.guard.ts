import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../demo/service/auth.service";

export const doctorPatientGuard: CanActivateFn = (route, state) => {
    if(inject(AuthService).isDoctorPatient())
        return true;
    else
        inject(Router).navigate( ['/auth/access'])
    return false;
};
