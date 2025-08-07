# Filmng

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.0.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

"poster_sizes": ["w92", "w154", "w185", "w342", "w500", "w780", "original"],
"backdrop_sizes": ["w300", "w780", "w1280", "original"],

| Dato TMDB             | Propiedad típica    | Ejemplo                           |
| --------------------- | ------------------- | --------------------------------- |
| Título original       | `original_title`    | *Dune: Part Two*                  |
| Descripción           | `overview`          | "Paul Atreides unites..."         |
| Fecha de estreno      | `release_date`      | 2024-03-01                        |
| Duración              | `runtime`           | 165 minutos                       |
| Idioma original       | `original_language` | `en` (puedes mapearlo a "Inglés") |
| Géneros               | `genres[]`          | Acción, Aventura, Ciencia ficción |
| Calificación promedio | `vote_average`      | ⭐ 8.4                            |
| Total de votos        | `vote_count`        | (2345 votos)                      |
| Estado                | `status`            | Released / Post Production        |
