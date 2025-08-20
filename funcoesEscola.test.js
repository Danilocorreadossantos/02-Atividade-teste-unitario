//  alunoAprovado,
//  listaProfessores,
//  validarEmail,
//  calcularFaltas,
//  verificarUsuarioLogado

const funcoesEscola = require("./funcoesEscola");

test ("Verifica se o aluno foi aprovado", function(){
    expect(funcoesEscola.alunoAprovado(8)).toBe(true);
})

test("Verifica se o aluno foi reprovado", function(){
    expect(funcoesEscola.alunoAprovado(5)).toBe(false);
})

test("Listar Professores", function(){
    const listaProfessores = funcoesEscola.listaProfessores()
    expect(listaProfessores).toContain("Marcos");
})

test("Validar email", function(){
    const emailCorreto = funcoesEscola.validarEmail("teste@email.com")
    expect(emailCorreto).toBe(true)

})

test("Verificar se email está incorreto", function(){
    const emailIorreto = funcoesEscola.validarEmail("testeemail.com")
    expect(emailIorreto).toBe(false)

})

test("Verificar faltas", function(){
    const porcentagemFaltas = funcoesEscola.calcularFaltas(20,5)
    expect(porcentagemFaltas).toBe("25.00");
})

test("Verificar Login", function(){
    const loginCorreto = funcoesEscola.verificarUsuarioLogado("admin");
    expect(loginCorreto).toBe("admin")
})