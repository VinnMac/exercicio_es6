const alunos = [
    {nome: "Joao", nota: 4.9},
    {nome: "Marcela", nota: 9.6},
    {nome: "Igor", nota: 7.5},
    {nome: "Yasmin", nota: 10},
    {nome: "Thiago", nota: 3.2},
    {nome: "Rian", nota: 2.1},
    {nome: "Luan", nota: 0}
];

const nomesDosAprovados = alunos.filter(aluno => aluno.nota >= 6).map(aluno => aluno.nome);

console.log(nomesDosAprovados);

const somaDasNotas = alunos.reduce((acumulador, aluno) => {
    acumulador += aluno.nota;
    return acumulador;
}, 0)

const mediaDasNotas = somaDasNotas / alunos.length;

console.log(somaDasNotas);
console.log(mediaDasNotas);

const alunosAprovados = alunos.filter(aluno => aluno.nota >= 6);
const alunosReprovados = alunos.filter(aluno => aluno.nota < 6);

console.log(alunosAprovados);
console.log(alunosReprovados);