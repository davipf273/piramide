const Piramide = require("../models/Piramide")

describe('Teste unitario dos metedos da classe piramide',()=>{
    test('Teste do metodo calcular area da Base',()=>{
        const piramide = new Piramide(3,3)
        const areaBase = 23.383
        expect(piramide.calcularAreaBase()).toBeCloseTo(areaBase,3)
    })
    test('Teste do metodo calcular area da Lateral',()=>{
        const piramide = new Piramide(3,3)
        const areaLateral = 70.148
        expect(piramide.calcularAreaLateral()).toBeCloseTo(areaLateral,3)
    })
    test('Teste do metodo calcular Volume',()=>{
        const piramide = new Piramide(3,3)
        const volume = 23.383
        expect(piramide.calcularVolume()).toBeCloseTo(volume,3)
    })
})