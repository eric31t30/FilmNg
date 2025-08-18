import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { TmdbService } from "../services/tmdb";

@Injectable({providedIn: "root"})
export class ActorMovies implements Resolve<any>{
    constructor(private tmdb: TmdbService){}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    
        const id = Number(route.paramMap.get('id'))
        const page = Number(route.queryParamMap.get('page') || 1);

        return this.tmdb.getActorMovies(id, page)
    }
    
}