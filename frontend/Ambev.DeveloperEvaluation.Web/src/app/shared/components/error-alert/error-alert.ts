import { Component, input } from '@angular/core';
import { HlmAlertImports } from '@spartan-ng/helm/alert';

@Component({
  selector: 'app-error-alert',
  standalone: true,
  imports: [...HlmAlertImports],
  template: `
    @if (message()) {
      <div hlmAlert variant="destructive" class="mb-4">
        <p hlmAlertTitle>Error</p>
        <p hlmAlertDescription>{{ message() }}</p>
      </div>
    }
  `,
})
export class ErrorAlertComponent {
  readonly message = input<string | null>(null);
}
