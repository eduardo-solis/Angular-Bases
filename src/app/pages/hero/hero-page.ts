import { Component, computed, signal } from "@angular/core";
import { UpperCasePipe } from "@angular/common";


@Component({
    templateUrl: './hero-page.html',
    imports: [UpperCasePipe],
})
export class HeroPage {

    public name = signal('Ironman');
    public age = signal(45);
    readonly heroDescription = computed(() => {
        return `${ this.name() } - ${ this.age() } años`;
    })
    readonly capitalizeName = computed(() => this.name().toUpperCase() )

    //getHeroDescription ():string {
    //    return `${ this.name() } - ${ this.age() } años`;
    //}

    changeHero(){
        this.name.set('Spiderman')
        this.age.set(25);
    }

    resetForm(){
        this.name.set('Ironman');
        this.age.set(45);
    }

    chageAge(){
        this.age.set(60);
    }

}