import { HttpInterceptorFn } from '@angular/common/http';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject } from '@angular/core';

export const AuthInterceptor:HttpInterceptorFn = (req, next) => {
  
  const excludedUrls = ['/login','/register'];
  const isExcluded = excludedUrls.some(url => req.url.includes(url));

  if(isExcluded){
    return next(req);
  }
  
  const token = localStorage.getItem('token');

    if(token){
      const authReq = req.clone({
        setHeaders:{
          Authorization: `Bearer ${token}`
        }
      });
      return next(authReq);
    }
    return next(req);
  }

