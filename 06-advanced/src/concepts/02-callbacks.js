import { heroes } from "../../data/heroes"

/**
 * 
 * @param {HTMLDivElement} element
 */


export const callbackComponent = ( element ) => {

        const id1 = '5d86371f233c9f2425f16916';
        const id2 = '5d86371f97c29d020f1e1f6d';

        findHero( id1, (error, hero1) => {
                // element.innerHTML = hero?.name || "No hay heroe";
                if ( error ) {
                        element.innerHTML = error;
                        return;
                }

                findHero( id2, (error, hero2) => {
                       if ( error ) {
                           element.innerHTML = error;
                           return;
                       }

                       element.innerHTML = `${ hero1.name } / ${ hero2.name}`;
                })
                 
        } );         

}



/**
 * 
 * @param {String} id
 * @param { ( error: String|Null, hero: object)=> void } callback
 */
const findHero = ( id, callback ) => {

        const hero = heroes.find( hero => hero.id === id );

        if ( !hero ) {
                callback(`Hero with id ${ id } not found.`);
                return;
        }

        callback( null, hero );
}







