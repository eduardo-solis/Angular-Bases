import { Component, computed, signal } from "@angular/core";
import { NgClass } from "@angular/common";

interface Character {
    id: number;
    name: string;
    power: number;
}

@Component({
    templateUrl: "./dragonball-page.html",
    imports: [
        //NgClass
    ]
})
export class DragonballPage {

    name = signal('')
    power = signal(0)

    characters = signal<Character[]>([
        { id:1, name: "Goku", power: 9001 },
    ])

    /* powerClasses = computed( () => {
        return {
            'text-danger': true
        }
    }) */

    addCharacter(){
        if ( !this.name() || !this.power() || this.power() <= 0) {
            return;
        }
        
        const newCharacter: Character = {
            id: this.characters().length + 1,
            name: this.name(),
            power: this.power()
        };
        this.characters.update( chars => [ ...chars, newCharacter ] );
        this.resetFields();
    }

    resetFields(){
        this.name.set('');
        this.power.set(0);
    }


}