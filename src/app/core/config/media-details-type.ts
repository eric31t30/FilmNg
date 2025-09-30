export interface MediaDetailType {
    budget?: number;
    id: number;
    type: 'movie' | 'tv';
    title: string;
    tagline?: string;
    overview: string;
    releaseYear: string;
    revenue?: number;
    runtime?: number;
    genres: any[];
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    vote_count: number;
    original_language: string;
    homepage?: string;
    credits: any;
    videos: any;
    production_companies: any[];
    director?: any;
    writer?: any;

    status?: any;
}

