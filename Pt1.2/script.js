let produtos = []


async function lerModificar() {
    const ler = require('./data.jason')
    users = await ler.json()
}

async function Mod(){
    await lerModificar();

    const teste = produtos.map((produto) => {
        let prod = []
        produtos.map((produto) => {
            if (users.nome == users.nome){
                return prod.push({nome: nome.id})
            }
        })
        return 0
    })
    
    console.log(teste)
}

Mod();