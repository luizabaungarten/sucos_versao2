let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e) => {
    e.preventDefault()

    const fragrancia = document.getElementById('fragrancia').value
    const volume = Number(document.getElementById('volume').value)
    const quantidade = Number(document.getElementById('quantidade').value)
    const preco = Number(document.getElementById('preco').value)
    const idUsuario = Number(document.getElementById('idUsuario').value)

    const perfume = {
        fragrancia: fragrancia,
        volume: volume,
        quantidade: quantidade,
        preco: preco,
        idUsuario: idUsuario
    }

    fetch('http://localhost:3000/perfume', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(perfume)
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `<p>${dados.message}</p>`
        document.querySelector('form').reset()
    })
    .catch((err) => {
        console.error('Erro ao cadastrar o perfume', err)
        resposta.innerHTML = `<p>Erro ao cadastrar o perfume</p>`
    })
})