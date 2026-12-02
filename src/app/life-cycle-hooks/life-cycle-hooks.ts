import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, signal, SimpleChange, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-life-cycle-hooks',
  imports: [FormsModule],
  templateUrl: './life-cycle-hooks.html',
  styleUrl: './life-cycle-hooks.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LifeCycleHooks {
  @Input() givenName: string = '';

  @Output() givenNameChange = new EventEmitter<string>();

  // lifecyclehooks execution order 1,constructor 2,ngOnChanges 3,ngOnInit 4,ngDoCheck 5,ngAfterContentInit 6,ngAfterContentChecked 7,ngAfterViewInit 8,ngAfterVieChecked 9,ngOnDestroy

  constructor() {
    console.log('inside constructor');
  }

  ngOnChanges(changes: SimpleChanges): void {
    //this works opnly when component communicates using @Inout()
    console.log(`the input value changes:${this.givenName}`)

    if (changes['givenName']) {
      const current = changes['givenName'].currentValue;
      const previous = changes['givenName'].previousValue;
      const isFirst = changes['givenName'].firstChange;
      console.log(`Input updated from "${previous}" to "${current}". First time? ${isFirst}`);
    }

  }

  ngOnInit(): void {
    console.log('inside ngOnInit')
  }
  onNameChange(newValue: string) {
    this.givenNameChange.emit(newValue);
  }

  ngDoCheck(): void {
    console.log('runs on every change');
  }

  ngAfterContentInit(): void {
    //this is used to wait untill all the datas arrive instaed if we use ngInit it shows only the
    //  initial value The Box: You provide the house (the main component).The Content: Your guests bring the food
    //  dishes (<ng-content>).The Hook: ngAfterContentInit() is the exact moment all guests have arrived and
    //  put their food on the table.Before this moment, you cannot count the dishes because they aren't 
    // there yet. Once this hook fires, you can finally look at the table, see what everyone brought, and 
    // start organizing the party.
    console.log('ngAfterContentInit: Projected content ready.');
  }

  ngAfterContentChecked(): void {
    //ngAfterContentChecked() fires every time Angular re-checks the food on the table to make sure nothing changed.
    // While ngAfterContentInit() runs only once when guests first put their food down, ngAfterContentChecked() runs over 
    // and over again during the party whenever someone updates or changes a dish.
    console.log('ngAfterContentChecked: Projected content verified.');

  }
  ngAfterViewInit(): void {
    // 6. Runs once when the component HTML/DOM and children are fully rendered.
    console.log('ngAfterViewInit: DOM is fully ready.');
  }
  ngAfterViewChecked(): void {
    // 7. Runs after checking the rendered HTML view.
    console.log('ngAfterViewChecked: View verified.');
  }
  ngOnDestroy(): void {
    // 8. Runs right before component is removed from the DOM.
    console.log('ngOnDestroy: Cleaning up resources.')
  }


}
