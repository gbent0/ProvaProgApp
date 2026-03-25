 class Automovel {

    #id
    #marca
    #modelo
    #preco
    #disponivel
    
    constructor(id, marca, modelo, preco){
        this.#id = id
        this.#marca = marca
        this.#modelo = modelo
        this.#preco = preco
        this.#disponivel = true
    }

    getId(){
        return this.#id
    }

    getMarcaModelo(){
        return this.#marca && this.#modelo
    }

    setMarca(marca){
        return !marca  ? console.error("Erro ao setar marca") : this.#marca = marca
    }

    setModelo(modelo){
        return !modelo ? console.error("Erro ao setar modelo") : this.#modelo = modelo
    }

    getPreco(){
        return this.#preco
    }

    setPreco(preco){
        return !preco <= 0 && !this.#disponivel == false ? console.error("Erro ao setar preço (veículo inspisponível)") : this.#preco = preco
    }

    changePreco(){
        return this.#disponivel === true ? this.#preco = "" : "Carro indisponível"
    }

    verifyUserActivity(){
        return this.#disponivel === true ? true : false
    }

    sellCar(){
        return this.#disponivel === true ? this.#disponivel = false : "Indisponível para venda"
    }

}

class Carro extends Automovel {

    portas

    constructor(id, marca, modelo, preco){
        super(id, marca, modelo, preco, portas)

        this.portas = portas
    }

    showData(){
        return {
            id: this.getId(),
            marca: this.getMarcaModelo(),
            modelo: this.getMarcaModelo(),
            preco: this.getPreco()
            portas: this.portas
            // disponivel: this.verifyUserActivity() não faço ideia do pq nao estar funcionando essa linha
        }
    }

    changeData(disponivel){
        if(this.verifyUserActivity(disponivel) == false){
            return console.error("Não é possível vender o automóvel.")
        }
        else{
            this.sellCar(disponivel)
        }
    }
}

class Moto extends Automovel {

    cilindradas

    constructor(id, marca, modelo, preco){
        super(id, marca, modelo, preco, cilindradas)

        this.cilindradas = cilindradas
    }

    showData(){
        return {
            id: this.getId(),
            marca: this.getMarcaModelo(),
            modelo: this.getMarcaModelo(),
            preco: this.getPreco()
            cilindradas: this.cilindradas
            // disponivel: this.verifyUserActivity() não faço ideia do pq nao estar funcionando essa linha
        }
    }

    changeData(disponivel){
        if(this.verifyUserActivity(disponivel) == false){
            return console.error("Não é possível vender o automóvel.")
        }
        else{
            this.sellCar(disponivel)
        }
    }
}

const c1 = new Carro("1", "fiat", "kwid", 10000)
// const moto = new Moto("S1000RR", "BMW", "Azul", 2025, "1000cc")
console.log(c1.showData());