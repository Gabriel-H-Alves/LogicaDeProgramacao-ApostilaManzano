/*6) -  */

alert("===  ===")

let agenda = []


function menu() {
    return Number(
        prompt(
            "AGENDA\n" +
            "1 - Cadastrar 10 registros\n" +
            "2 - Pesquisar por nome\n" +
            "3 - Ordenar por nome\n" +
            "4 - Listar todos os registros\n" +
            "5 - Sair\n\n" +
            "Digite uma opção:"
        )
    );
}


function cadastrar() {
    agenda = [];

    for (let i = 0; i < 10; i++) {
        let nome = prompt(`Digite o nome da ${i + 1}ª pessoa:`);
        let endereco = prompt(`Digite o endereço de ${nome}:`);
        let telefone = prompt(`Digite o telefone de ${nome}:`);

        agenda.push({ nome, endereco, telefone });
    }

    alert("Cadastro concluído com sucesso!");
}

function pesquisar() {
    let busca = prompt("Digite o nome para pesquisar:");

    let encontrado = false;

    for (let i = 0; i < agenda.length; i++) {
        if (agenda[i].nome.toLowerCase() === busca.toLowerCase()) {
            alert(
                `Registro encontrado:\n` +
                `Nome: ${agenda[i].nome}\n` +
                `Endereço: ${agenda[i].endereco}\n` +
                `Telefone: ${agenda[i].telefone}\n` +
                `Posição: ${i}`
            );
            encontrado = true
            break;
        }
    }

    if (!encontrado) {
        alert("Nome não encontrado.")
    }
}


function ordenar() {
    agenda.sort((a, b) => a.nome.localeCompare(b.nome))
    alert("Agenda ordenada por nome!")
}


function listar() {
    let texto = "";
    for (let i = 0; i < agenda.length; i++) {
        texto +=
            `Registro ${i + 1}\n` +
            `Nome: ${agenda[i].nome}\n` +
            `Endereço: ${agenda[i].endereco}\n` +
            `Telefone: ${agenda[i].telefone}\n\n`
    }

    alert(texto)
}


let opcao

do {
    opcao = menu()

    switch (opcao) {
        case 1:
            cadastrar()
            break
        case 2:
            pesquisar()
            break
        case 3:
            ordenar()
            break
        case 4:
            listar()
            break
        case 5:
            alert("Saindo do programa...")
            break
        default:
            alert("Opção inválida!")
    }

} while (opcao !== 5)