import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppConfigService } from '../services/app-config.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    constructor(private snack: MatSnackBar, private cfg: AppConfigService) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        try {
            const token = localStorage.getItem('token');
            const cfg = this.cfg.getConfig();
            const skipUrls = cfg?.endpoints ? [cfg.endpoints['login']] : ['/auth/login'];
            const shouldSkip = skipUrls.some(u => u && req.url.includes(u));
            if (token && !shouldSkip) {
                const authReq = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
                return next.handle(authReq).pipe(
                    catchError((err: HttpErrorResponse) => {
                        const msg = err?.error?.message || err.message || 'Request failed';
                        this.snack.open(msg, 'Close', { duration: 5000 });
                        return throwError(() => err);
                    })
                );
            }
        } catch (e) {
        }

        return next.handle(req).pipe(
            catchError((err: HttpErrorResponse) => {
                const msg = err?.error?.message || err.message || 'Request failed';
                this.snack.open(msg, 'Close', { duration: 5000 });
                return throwError(() => err);
            })
        );
    }
}
