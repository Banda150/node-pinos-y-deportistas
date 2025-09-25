
const { inquirerMenu, pausa, inquirerPinos, pinoInvierno, pinoVerde, pinoInviernoEsferas, 
    pinoVerdeEsferas,Canelo, Messi, Usain, Michael, inquirerDeportistas } = require('./helpers/inquirer');

console.clear();

const main = async () => {
    let pinoodeportista = '';
    let optPinos = '';
    let optDeportistas = '';

//ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL//
//ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL-ESTRUCTURAS-DE-CONTROL//
    do {
        pinoodeportista = await inquirerMenu();

        switch (pinoodeportista) {
            case '1':
                console.log('>> Selecciona el pino de tu preferencia:\n');
                optPinos = await inquirerPinos();
                switch (optPinos) {
                    case '1':
                        pinoVerde();
                        break
                    case '2':
                        pinoInvierno();
                        break
                    case '3':
                        pinoInviernoEsferas();
                        break
                    case '4':
                        pinoVerdeEsferas();
                        break
                }
                break;

            case '2':
                console.log('>> Selecciona tu deportista favorito:\n');
                optDeportistas = await inquirerDeportistas();
                switch (optDeportistas) {
                    case '1':
                        Canelo();
                        break
                    case '2':
                        Messi();
                        break
                    case '3':
                        Usain();
                        break
                    case '4':
                        Michael();
                        break
                }
                break;

            case '0':
                console.log('>> Saliendo de la app...\n');
                break;
        }

        await pausa();
    } while (pinoodeportista !== '0');

}

main();

