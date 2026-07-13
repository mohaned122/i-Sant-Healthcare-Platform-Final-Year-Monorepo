import {CanActivateFn, Router} from '@angular/router';
import {inject} from "@angular/core";
import {AuthService} from "../demo/service/auth.service";

export const visiterGuard: CanActivateFn = (route, state) => {
    if(inject(AuthService).isUser()) {
        alert("vous étes déja user");
        return false;
    }
    return true;
};
