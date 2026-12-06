let resposta = document.getElementById('resposta')
let btn_atualizar = document.getElementById('btn_atualizar')

btn_atualizar.addEventListener('click', (e) => {
    e.preventDefault()

    const codUsuario = Number(document.getElementById('codUsuario').value)
    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const cpf = document.getElementById('cpf').value
    const telefone = document.getElementById('telefone').value

    const usuarioAtualizado = {
        nome: nome,
        email: email,
        cpf: cpf,
        telefone: telefone
    }

    fetch(`http://localhost:3000/usuario/${codUsuario}` , {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(usuarioAtualizado)
    })
    .then (res => res.json())
    .then (dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `
        <div>
        <p>Código: ${dados.codUsuario}</p>
        <p>Nome: ${dados.nome}</p>
        <p>E-mail: ${dados.email}</p>
        <p>CPF: ${dados.cpf}</p>
        <p>Telefone: ${dados.telefone}</p>
        </div>`
    })
    .catch((err) => {
        console.error('Erro ao atualizar o usuário', err)
        resposta.innerHTML = '<p>Erro ao tentar atualizar o usuário.</p>'
    })
})