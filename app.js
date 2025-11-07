// Array Methods

// Push 

// let times = []

// let palavra = 'Ceará'
// let palavra2 = 'Fortaleza'

// times.push(palavra)
// times.push(palavra2)
// console.log(times); 

// Splice (troca ou remove item dentro do array)

// let times = ['Flamengo','Palmeiras','Vasco','Ceara','Fortaleza','Corinthians']

// times.splice(2,1,'Icasa')

// console.log(times);

// Pop 

// let times = ['Flamengo','Palmeiras','Vasco','Ceara','Fortaleza','Corinthians']

// times.pop()
// times.pop()
// console.log(times);

// Encontrar com map quantas pessoas são maiores de idade

// const pessoas = [
//     { nome: "João", idade: 10 },
//     { nome: "Maria", idade: 40 },
//     { nome: "Pedro", idade: 15 },
//     { nome: "Lucas", idade: 25 }
// ];

// let pessoasMaioresDeIdade = []

// pessoas.map(pessoa => {
//     if(pessoa.idade >= 18) {pessoasMaioresDeIdade.push(pessoa)}
// })
// console.log(pessoasMaioresDeIdade);

//Filter 
// const pessoas = [
//     { nome: "João", idade: 10 },
//     { nome: "Maria", idade: 40 },
//     { nome: "Pedro", idade: 15 },
//     { nome: "Lucas", idade: 25 }
// ];

// let pessoasMaioresDeIdade = pessoas.filter(pessoa => pessoa.idade >= 18)
// console.log(pessoasMaioresDeIdade);


// const pessoas = [
//     { nome: "João", idade: 10 },
//     { nome: "Maria", idade: 40 },
//     { nome: "Pedro", idade: 15 },
//     { nome: "Ana", idade: 25 }
// ];

// // Find (Encontrar uma pessoa especifica)
// let pessoa = pessoas.find(pessoa => pessoa.nome === "Ana")
// console.log(pessoa);


// const usuarios = [
//   {
//     id: 1,
//     nome: "Ana Silva",
//     email: "ana.silva@teste.com",
//     senha: "Ana@2025",
//     cpf: "123.456.789-00",
//     telefone: "(11) 98765-4321",
//     cargo: "Desenvolvedora Full Stack",
//     ativo: true
//   },
//   {
//     id: 2,
//     nome: "Carlos Oliveira",
//     email: "carlos.oliveira@teste.com",
//     senha: "Carlos#1987",
//     cpf: "987.654.321-00",
//     telefone: "(21) 91234-5678",
//     cargo: "Product Manager",
//     ativo: true
//   },
//   {
//     id: 3,
//     nome: "Maria Santos",
//     email: "maria.santos@teste.com",
//     senha: "Maria$2024",
//     cpf: "456.789.123-00",
//     telefone: "(31) 99876-5432",
//     cargo: "UX Designer",
//     ativo: false
//   },
//   {
//     id: 4,
//     nome: "João Pereira",
//     email: "joao.pereira@teste.com",
//     senha: "Joao!1990",
//     cpf: "789.123.456-00",
//     telefone: "(48) 98765-1234",
//     cargo: "DevOps Engineer",
//     ativo: true
//   },
//   {
//     id: 5,
//     nome: "Fernanda Costa",
//     email: "fernanda.costa@teste.com",
//     senha: "Fer123456*",
//     cpf: "321.654.987-00",
//     telefone: "(19) 97654-3210",
//     cargo: "QA Analyst",
//     ativo: true
//   }
// ];

// let email = "fernanda.costa@teste.com"
// let senha = "Fer123456*"

// function login(usuarios,email,senha) {
//     let usuario = usuarios.find(usuario => usuario.email === email && usuario.senha === senha)  
//     if (usuario===undefined) {
//         console.log('Usuário não encontrado');
//         return
//     }
//     console.log(usuarios);
    
// }

// login(usuarios,email,senha) 



// const usuarios = [
//   {
//     id: 1,
//     nome: "Ana Silva",
//     email: "ana.silva@teste.com",
//     senha: "Ana@2025",
//     cpf: "123.456.789-00",
//     telefone: "(11) 98765-4321",
//     cargo: "Desenvolvedora Full Stack",
//     ativo: true
//   },
//   {
//     id: 2,
//     nome: "Carlos Oliveira",
//     email: "carlos.oliveira@teste.com",
//     senha: "Carlos#1987",
//     cpf: "987.654.321-00",
//     telefone: "(21) 91234-5678",
//     cargo: "Product Manager",
//     ativo: true
//   },
//   {
//     id: 3,
//     nome: "Maria Santos",
//     email: "maria.santos@teste.com",
//     senha: "Maria$2024",
//     cpf: "456.789.123-00",
//     telefone: "(31) 99876-5432",
//     cargo: "UX Designer",
//     ativo: false
//   },
//   {
//     id: 4,
//     nome: "João Pereira",
//     email: "joao.pereira@teste.com",
//     senha: "Joao!1990",
//     cpf: "789.123.456-00",
//     telefone: "(48) 98765-1234",
//     cargo: "DevOps Engineer",
//     ativo: true
//   },
//   {
//     id: 5,
//     nome: "Fernanda Costa",
//     email: "fernanda.costa@teste.com",
//     senha: "Fer123456*",
//     cpf: "321.654.987-00",
//     telefone: "(19) 97654-3210",
//     cargo: "QA Analyst",
//     ativo: true
//   }
// ];

// let email = "joao.pereira@teste.com"
// function removerUsuario(usuario,email) {
//     let index = usuarios.findIndex(usuario => usuario.email === email)
//     usuarios.splice(index,1)
//     console.log(usuarios);
    
// }
// removerUsuario(usuarios,email);

// Update 

// let email = "joao.pereira@teste.com"

// let novosDados = {
//     id: 666,
//     nome: "Jully Enderson",
//     email: "jullyenderson@teste.com",
//     senha: "123bolinha4",
//     cpf: "209.654.987-00",
//     telefone: "(19) 97654-3210",
//     cargo: "Dono de Paredão",
//     ativo: true
// }

// function atualizaUsuario(usuarios,email,novosDados) {
//     let index = usuarios.findIndex(usuario => usuario.email === email)
//     usuarios.splice(index,1,novosDados)
//     console.log(usuarios);
    
// }
// atualizaUsuario(usuarios,email,novosDados)

// 1
// let frutas = ["maçã", "banana"];
// Adicione "laranja" e "manga" de uma vez só usando push
// Resultado esperado: ["maçã", "banana", "laranja", "manga"]

// let frutas = ["maçã", "banana"]

// let palavra = 'laranja'
// let palavra2 = 'manga'

// frutas.push(palavra)
// frutas.push(palavra2)
// console.log(frutas); 


// // 2
// let numeros = [10, 20];
// // // Adicione o número 30, depois adicione 40 e 50 de uma vez
// // // Resultado esperado: [10, 20, 30, 40, 50]

// let numero1 = 30
// let numero2 = 40
// let numero3 = 50
// numeros.push(numero1)
// numeros.push(numero2)
// numeros.push(numero3)
// console.log(numeros); 



// // let index = numeros.findIndex(numeros => numero1 && numero2 && numero3)

