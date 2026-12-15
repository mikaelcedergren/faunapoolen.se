import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import {
  CxCardComponent,
  CxGridComponent,
  CxParallaxDirective,
  CxStackComponent,
} from '@mikaelcedergren/cx-framework';
import { FAUNAPOOLEN_COPY, FAUNAPOOLEN_PROCESS } from '../content/faunapoolen-content';

@Component({
  selector: 'fp-process',
  imports: [CxCardComponent, CxStackComponent, CxGridComponent, CxParallaxDirective],
  templateUrl: './process.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProcessComponent {
  @Input() heading: string = FAUNAPOOLEN_COPY.home.processTitle;
  @Input() steps: ReadonlyArray<{ number: string; title: string; body: string }> =
    FAUNAPOOLEN_PROCESS;
  @Input() image = '/assets/images/faunapoolen/editorial/process-evening.webp';
}
