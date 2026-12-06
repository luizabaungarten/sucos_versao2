let resposta = document.getElementById('resposta')
let btn_listar = document.getElementById('btn_listar')

btn_listar.addEventListener('click', (e) => {
    e.preventDefault()

    fetch('http://localhost:3000/usuarios')
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        let conteudo = ''
        dados.forEach(el => {
            conteudo += `
        <div>
        <p>Código: ${dados.codUsuario}</p>
        <p>Nome: ${dados.nome}</p>
        <p>E-mail: ${dados.email}</p>
        <p>CPF: ${dados.cpf}</p>
        <p>Telefone: ${dados.telefone}</p>
        </div>`

        })

        resposta.innerHTML = conteudo
    })
    .catch((err) => {
        console.error('Erro ao listar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.<p>'
    })
})