import { CanActivateFn } from '@angular/router';
import {AuthService} from "../services/auth.service";
import {inject} from "@angular/core";
import {Router} from "@angular/router"

export const logedInGuard: CanActivateFn = (route, state) => {
  if(inject(AuthService).isPatient())
    return true;
  else
    inject(Router).navigate( ['/login'],{ queryParams: { error: '1' } })
    return false;
};
