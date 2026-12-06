let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e) => {
    e.preventDefault()

    const codUsuario = Number(document.getElementById('codUsuario').value)

    fetch(`http://localhost:3000/usuario/${codUsuario}`)
    .then(res => res.json())
    .then(dados => {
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
        console.error('Erro ao consultar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.</p>'
    })
})