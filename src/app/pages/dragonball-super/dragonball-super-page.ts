import { Component, inject, signal } from "@angular/core";
import { CharacterList } from "../../components/dragonball/character-list/character-list";
import { Character } from "../../interfaces/character";
import { CharacterAdd } from "../../components/dragonball/character-add/character-add";
import { DragonballService } from "../../services/dragonball";

@Component({
    templateUrl: "./dragonball-super-page.html",
    selector: 'dragonball-super',
    imports: [CharacterList, CharacterAdd]
})
export class DragonballSuperPage {

    public dragonballService = inject(DragonballService)


}