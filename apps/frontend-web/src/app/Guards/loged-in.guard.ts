import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../demo/service/auth.service";

export const logedInGuard: CanActivateFn = (route, state) => {
    if(inject(AuthService).islogged())
        return true;
    else
        inject(Router).navigate( ['/auth/access'])
    return false;
};
