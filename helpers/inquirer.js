require('colors');
const fs = require('fs');
const {} = require('colors');
const inquirer = require('inquirer');


const inquirerMenu = async () => {
    console.clear();
    process.stdout.write('\x1Bc');
    console.log('============================================================================================================================================================'.green);
    console.log('                                                                     Seleccione una opción');
    console.log('============================================================================================================================================================\n'.green);
    console.log('                                                Si seleccionas la opción Pinos podrás ver pinos de diferentes colores,')
    console.log('                                        si seleccionas la opción Deportistas podrás ver la información de deportistas famosos.')

    const preguntas = [{
        type: 'list',
        name: 'opcion',
        message: '¿Qué desea hacer?',
        choices: [{ value: '1', name: '1.Pinos' }, { value: '2', name: '2.Deportistas' }, { value: '0', name: '0.Salir' }]
    }];
    const { opcion } = await inquirer.prompt(preguntas)
    return opcion;
}

//INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS//
//INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS-INICIO DE CODIGO DE PINOS//

const inquirerPinos = async () => {
    console.clear();
    process.stdout.write('\x1Bc');
    console.log('============================================================================================================================================================'.green);
    console.log('                                                                     Seleccione una opción');
    console.log('============================================================================================================================================================\n'.green);
    console.log('                                            !Muy bien¡ seleccionaste Pinos, selecciona el pino de tu preferencia.')

    const pinos = [{
        type: 'list',
        name: 'opcion',
        message: '¿Qué desea hacer?',
        choices: [{ value: '1', name: '1.Pino verde' },{ value: '2', name: '2.Pino invierno' }, { value: '3', name: '3.Pino invierno con esferas' },
        { value: '4', name: '4.Pino verde con esferas' }, { value: '0', name: '0.Salir' }]
    }];
    const { opcion } = await inquirer.prompt(pinos)
    return opcion;
}

const pinoInvierno = async (altura = 30, caracter = '*') => {
    console.clear();
    process.stdout.write('\x1Bc');
    console.log('============================================================================================================================================================'.green);
    console.log('                                                                          Pino invierno');
    console.log('============================================================================================================================================================'.green);
    console.log('............................................................................................................................................................'.cyan);

    let repcaracter = 1;
    let rep;
    let espacios ='.'.cyan.repeat(51);
    let espacios2 ='.'.cyan.repeat(46);


    for (let i = 0; i <= altura; i++) {
        rep = altura - 1 - i
        if (i < altura) {
            console.log(espacios + `${'.'.cyan.repeat(rep)}${caracter.repeat(repcaracter).cyan}${'.'.cyan.repeat(rep)}` + espacios2)
            repcaracter = repcaracter + 2
        } else {
            caracter = '##'
            rep = 1
            console.log(espacios + `${'.'.cyan.repeat(altura - 2)}${caracter.yellow.dim}${'.'.cyan.repeat(altura - 1)}` + espacios2)
            console.log(espacios + `${'.'.cyan.repeat(altura - 2)}${caracter.yellow.dim}${'.'.cyan.repeat(altura - 1)}` + espacios2)
        }
    }
}

const pinoInviernoEsferas = async (altura = 30, caracter = '*') => {
    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                     Pino invierno con esferas');
    console.log('============================================================================================================================================================'.green);

    let caracter2 = '@';
    let caracter3 = '⭐️';
    let repcaracter = 1;
    let rep;
    let espacios =' '.repeat(51);
    let espacios2 =' '.repeat(50);
    const colores = ['red', 'blue', 'yellow'];

    const construirLinea = () => {
        let linea = '';
//Si es par imprime '*'
        for (let i = 0; i < repcaracter; i++) {
            if (i % 2 === 0) {
                linea = linea + caracter.cyan
//Si es impar imprime '@' alternando entre el arreglo de colores
            } else {
                const color = colores[Math.floor(i / 2) % colores.length];
                linea = linea + caracter2[color];
            }
        }

        return linea;
    };

    console.log(espacios2 + `${' '.repeat(altura - 1)}${caracter3.yellow}${' '.repeat(altura - 1)}`)

    for (let i = 0; i <= altura; i++) {
        rep = altura - 1 - i
        if (i < altura) {
            const centro = construirLinea(caracter, caracter2, repcaracter);
            console.log(espacios + `${' '.repeat(rep)}${centro}${' '.repeat(rep)}`);
            repcaracter = repcaracter + 2
        } else {
            caracter = '##'
            rep = 1
            console.log(espacios + `${' '.repeat(altura - 2)}${caracter.yellow.dim}${' '.repeat(altura - 1)}`)
            console.log(espacios + `${' '.repeat(altura - 2)}${caracter.yellow.dim}${' '.repeat(altura - 1)}`)
        }
    }
}

const pinoVerde = async (altura = 30, caracter = '*') => {

    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                            Pino verde');
    console.log('============================================================================================================================================================'.green);

    let caracter3 = '⭐️'
    let repcaracter = 1;
    let rep;
    let espacios =' '.repeat(51);
    let espacios2 =' '.repeat(51);
    console.log(espacios2 + `${' '.repeat(altura - 1)}${caracter3}${' '.repeat(altura - 1)}`)

    for (let i = 0; i <= altura; i++) {
        rep = altura - 1 - i
        if (i < altura) {
            console.log(espacios + `${' '.repeat(rep)}${'@'.red}${caracter.repeat(repcaracter).green}${'@'.blue}${' '.repeat(rep)}`);
            repcaracter = repcaracter + 2
        } else {
            caracter = '##'
            rep = 1
            console.log(espacios + `${' '.repeat(altura - 2)}${caracter.yellow.dim}${' '.repeat(altura - 1)}`)
            console.log(espacios + `${' '.repeat(altura - 2)}${caracter.yellow.dim}${' '.repeat(altura - 1)}`)
        }
    }
}

const pinoVerdeEsferas = async (altura = 30, caracter = '*') => {
    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                       Pino verde con esferas');
    console.log('============================================================================================================================================================'.green);

    let caracter2 = '@'
    let caracter3 = '⭐️'
    let repcaracter = 1
    let rep
    let espacios =' '.repeat(51);
    let espacios2 =' '.repeat(50);
        const colores = ['red', 'blue', 'yellow'];

    const construirLinea = () => {
        let linea = '';

        for (let i = 0; i < repcaracter; i++) {
            if (i % 2 === 0) {
                linea = linea + caracter.green
            } else {
                const color = colores[Math.floor(i / 2) % colores.length];
                linea = linea + caracter2[color];
            }
        }
        return linea;
    };

    console.log(espacios2 + `${' '.repeat(altura - 1)}${caracter3}${' '.repeat(altura - 1)}`)

    for (let i = 0; i <= altura; i++) {
        rep = altura - 1 - i
        if (i < altura) {
            const centro = construirLinea(caracter.green, caracter2, repcaracter);
            console.log(espacios + `${' '.repeat(rep)}${centro}${' '.repeat(rep)}`);
            repcaracter = repcaracter + 2
        } else {
            caracter = '##'
            rep = 1
            console.log(espacios + `${' '.repeat(altura - 2)}${caracter.yellow.dim}${' '.repeat(altura - 1)}`)
            console.log(espacios + `${' '.repeat(altura - 2)}${caracter.yellow.dim}${' '.repeat(altura - 1)}`)
        }
    }
}

//INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO//
//INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO DEPORTISTAS-INICIO DE CODIGO//

const inquirerDeportistas = async () => {

    console.clear();
    process.stdout.write('\x1Bc');
    console.log('============================================================================================================================================================'.green);
    console.log('                                                                     Seleccione una opción');
    console.log('============================================================================================================================================================\n'.green);
    console.log('                                        !Muy bien¡ seleccionaste Deportistas, selecciona el deportista de tu preferencia.')

    const deportistas = [{
        type: 'list',
        name: 'opcion',
        message: '¿Qué desea hacer?',
        choices: [{ value: '1', name: '1.Canelo Alverez' }, { value: '2', name: '2.Messi Cuccittini' },
        { value: '3', name: '3.Usain Bolt' }, { value: '4', name: '4.Michael Jordan' }, { value: '0', name: '0.Salir' }]
    }];
    const { opcion } = await inquirer.prompt(deportistas)
    return opcion;

}

const Canelo = () => {
    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                      Santos Saúl Álvarez Barragán'.yellow);
    console.log('============================================================================================================================================================\n'.green);
    try {
        const contenido = fs.readFileSync('./canelo.txt', 'utf8');
        console.log(contenido);
    } catch (err) {
        console.error('Error al leer el archivo:'.red, err.message);
    }
    console.log('\n============================================================================================================================================================'.yellow);
}

const Messi = () => {
    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                      Lionel Andrés Messi Cuccittini'.yellow);
    console.log('============================================================================================================================================================\n'.green);
    try {
        const contenido = fs.readFileSync('./messi.txt', 'utf8');
        console.log(contenido);
    } catch (err) {
        console.error('Error al leer el archivo:'.red, err.message);
    }
    //console.log('/n');
    console.log('\n============================================================================================================================================================'.yellow);

}

const Usain = () => {
    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                           Usain St. Leo Bolt'.yellow);
    console.log('============================================================================================================================================================\n'.green);
    try {
        const contenido = fs.readFileSync('./bolt.txt', 'utf8');
        console.log(contenido);
    } catch (err) {
        console.error('Error al leer el archivo:'.red, err.message);
    }
    console.log('\n============================================================================================================================================================'.yellow);

}

const Michael = () => {
    console.clear();
    process.stdout.write('\x1Bc');

    console.log('============================================================================================================================================================'.green);
    console.log('                                                                      Michael Jeffrey Jordan'.yellow);
    console.log('============================================================================================================================================================\n'.green);
    try {
        const contenido = fs.readFileSync('./michael.txt', 'utf8');
        console.log(contenido);
    } catch (err) {
        console.error('Error al leer el archivo:'.red, err.message);
    }
    console.log('\n============================================================================================================================================================'.yellow);
}

//PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA//
//PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA-PAUSA//

const pausa = async () => {
    const question = [{
        type: 'input',
        name: 'enter',
        message: `Precione ${'enter'.green} para continuar`
    }];
    console.log('\n');
    await inquirer.prompt(question);
}

module.exports = {
    inquirerMenu,
    inquirerPinos,
    pinoInvierno,
    pinoInviernoEsferas,
    pinoVerde,
    pinoVerdeEsferas,
    inquirerDeportistas,
    Canelo,
    Messi,
    Usain,
    Michael,
    pausa
}
