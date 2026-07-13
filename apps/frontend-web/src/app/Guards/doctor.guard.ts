import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../demo/service/auth.service";

export const doctorGuard: CanActivateFn = (route, state) => {
    if(inject(AuthService).isDoctor())
        return true;
    else
        inject(Router).navigate( ['/auth/access'])
    return false;
};
