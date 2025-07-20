import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat'
})
export class RuntimeFormatPipe implements PipeTransform {

  transform(minutes: number): string {
    if (!minutes || isNaN(minutes)) return '';
    
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    
    return `${hours}h ${mins}min`;
  }

}
