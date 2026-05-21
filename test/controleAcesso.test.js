import { validarAcessoCinema } from '../src/controleAcesso.js'
import assert from 'node:assert'

describe('Testando funções de acesso ao cinema', () => {
    it('Idade deve ser positiva', () => {
        const respostaAcesso = validarAcessoCinema(-1, "L")
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Classificação livre deve ser permitida para todas as idades', () => {
        const respostaAcesso = validarAcessoCinema(10, "L")
        assert.equal(respostaAcesso, "Permitido")
    })

    it('Se Idade for nula deve ser Não Permitido', () => {
        const respostaAcesso = validarAcessoCinema(null, "L")
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Se Classificação for nula deve ser Não Permitido', () => {
        const respostaAcesso = validarAcessoCinema(15, null)
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Verificar que quando uma idade é inferior a classificação retorna Não permitido', () => {
        const respostaAcesso = validarAcessoCinema(10, "16")
        assert.equal(respostaAcesso, "Não Permitido")
    })

    it('Verificar que quando uma idade é igual a classificação retorna Permitido', () => {
        const respostaAcesso = validarAcessoCinema(16, "16")
        assert.equal(respostaAcesso, "Permitido")
    })
})