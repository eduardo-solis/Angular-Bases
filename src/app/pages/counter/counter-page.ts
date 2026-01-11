import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
    templateUrl: './counter-page.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterPage {

    public counter = signal(0);

    constructor() {
        setInterval( () => {
            // this.increaseBy(1);
            console.log('Tick')
        }, 2000)
    }

    increaseBy( value: number ) {
        this.counter.update ( count => count + value );
    }

    reseatCounter(){
        this.counter.set(0);
    }

}