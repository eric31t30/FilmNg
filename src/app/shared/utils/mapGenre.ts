export function mapGenre(genre:any){
    
  switch (genre) {
    case 'Sci-Fi & Fantasy':
      return 'Ciencia Ficción y Fantasia';
    case 'Action & Adventure':
      return 'accion y aventura';
    case 'Kids':
      return 'Infantil';
    case 'News':
      return 'Noticias';
    case 'Talk':
      return 'Talk Show';
    case 'Reality':
      return 'Reality Show';
    case 'War & Politics':
      return 'Guerra y política';
    case 'Soap':
      return 'Telenovela';
    default:
      return genre;
  }
}