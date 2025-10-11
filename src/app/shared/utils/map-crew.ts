export function mapCrew(department: string): string {
  return (
    'CREW.' +
    department
      .toUpperCase()
      .replace(/ & /g, '_')
      .replace(/\s+/g, '_')
  );
}