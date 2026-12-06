let resposta = document.getElementById('resposta')
let btn_apagar = document.getElementById('btn_apagar')

btn_apagar.addEventListener('click', (e) => {
    e.preventDefault()

    const codUsuario = document.getElementById('codUsuario').value

    if(!codUsuario) {
        resposta.innerHTML = '<p>Por favor, informe o código do usuário.</p>'
        return
    }

    fetch(`http://localhost:3000/usuario/${codUsuario}` , {
        method: 'DELETE'
    })
    .then (res => res.json())
    .then (dados => {
        resposta.innerHTML = ''
        if (dados.message) {
            resposta.innerHTML = `<p>${dados.message}</p>`
        }else{
            resposta.innerHTML = '<p>Usuário excluído com sucesso.</p>'
        }
        document.querySelector('form').reset()
    })
    .catch((err) => {
        console.error('Erro ao apagar os dados', err)
        resposta.innerHTML = '<p>Erro ao tentar apagar o registro.</p>'
    })
})