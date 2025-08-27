function Telefone(telefoneCelularDDD, telefoneCelularNum){
    this.telefoneCelularDDD = telefoneCelularDDD
    this.telefoneCelularNum = telefoneCelularNum

    this.getDDD = function(){
        return this.telefoneCelularDDD
    }
    this.getNumero = function(){
        return this.telefoneCelularNum
    }

    this.setDDD = function(novoDDD){
        this.telefoneCelularDDD = novoDDD
    }

    this.setNumero = function(novoNum){
        this.telefoneCelularNum = novoNum
    }
}

function Endereco(Estado, Cidade, Rua, NumeroCasa){
    this.Estado = Estado
    this.Cidade = Cidade
    this.Rua = Rua
    this.NumeroCasa = NumeroCasa

    this.getEstado = function(){
        return this.Estado
    }

    this.getCidade = function(){
        return this.Cidade
    }

    this.getRua = function(){
        return this.Rua
    }

    this.getNumeroCasa = function(){
        return this.NumeroCasa
    }

    this.setEstado = function(novoEstado){
        this.Estado = novoEstado
    }

    this.setCidade = function(novaCidade){
        this.Cidade = novaCidade
    }

    this.setRua = function(novaRua){
        this.Rua = novaRua
    }

    this.setNumeroCasa = function(novoNumeroCasa){
        this.NumeroCasa = novoNumeroCasa
    }
}


function Cliente(nome, telefoneCelular, email, endereco) {
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco

    this.getNomeUp = function(){
        return this.nome.toUpperCase()
    }

    this.setNome = function(novoNome){
        this.nome = novoNome
    }

    this.getNomeLower = function(){
        return this.nome.toLowerCase()
    }
    
    this.getEmailUp = function(){
        return this.email.toUpperCase()
    }

    this.getEmailLower = function(){
        return this.email.toLowerCase()
    }

    this.getEnderecoUp = function(){
        return this.endereco.toUpperCase()
    }

    this.getEnderecoLower = function(){
        return this.endereco.toLowerCase()
    }

    this.decricao = function(){
            return `
            -------------
            Informações do Cliente:
            ${this.nome}
            -------------
            -------------
            Telefone:
            DDD: ${this.telefoneCelular.getDDD()}
            Número: ${this.telefoneCelular.getNumero()}
            -------------
            Endereço:
            Rua: ${this.endereco.getRua()}
            Número: ${this.endereco.getNumeroCasa()}
            Cidade: ${this.endereco.getCidade()}
            Estado: ${this.endereco.getEstado()}
            -------------`
        }
}

let telefone = new Telefone('11', '99999-9999')
let endereco = new Endereco('SP', 'São Paulo', 'Av. Paulista', '987')
let cliente = new Cliente('Carlos Conrado Heinz', telefone, 'carlos.conrado@app.com', endereco)

let telefone2 = new Telefone('12', '88888-8888')
let endereco2 = new Endereco('SP', 'Taubaté', 'Rua dos Ipês', '30')
let cliente2 = new Cliente('Alberto da Silva', telefone2, 'albertosilva@app.com', endereco2)

let Clientes = [cliente, cliente2]

function Reordenar(Todos) {
    this.Todos = Todos
    let ordenado = Todos.sort()
    return ordenado
}

console.log(cliente.decricao())
console.log(cliente2.decricao())

Clientes.sort((a, b) => a.nome.localeCompare(b.nome));

console.log('--- Lista de Clientes Ordenada por Nome ---');
for (let i = 0; i < Clientes.length; i++) {
    console.log(Clientes[i].decricao());
};
