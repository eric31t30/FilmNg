import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { TmdbService } from "../services/tmdb";
import { forkJoin, map } from "rxjs";

@Injectable({providedIn: "root"})
export class ActorSearch implements Resolve<any>{
    constructor(private tmdb: TmdbService){}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const id = Number(route.paramMap.get('id'));
        
        return forkJoin({
            actor: this.tmdb.getActor(id),
            movies: this.tmdb.getActorMovies(id, 10),
            cast: this.tmdb.getActorBasicMovies(id)
        }).pipe(
            map(res=>{
                const sortedMovies = res.movies
                    .filter((m:any) => m.release_date && m.status == "Released");

                const sortedAllMovies = res.cast
                    .filter((m:any) => 
                        m.poster_path && 
                        m.release_date &&
                        new Date(m.release_date) <= new Date()
                    )
                    .sort( (a: any, b: any) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime());

                return {
                    actor: res.actor,
                    movies: sortedMovies,
                    cast: sortedAllMovies
                }
            })
        )

    }
    
}