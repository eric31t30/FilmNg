import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { TmdbService } from "../services/tmdb";

@Injectable({providedIn: "root"})
export class ActorSearch implements Resolve<any>{
    constructor(private tmdb: TmdbService){}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const id = Number(route.paramMap.get('id'));
        
        return this.tmdb.getActor(id);

    }
    
}