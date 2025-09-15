import dados from "../models/dados.js"
const {personagens} = dados;

const getAllPersonagens = (req, res) =>{
    const resultado = personagens;

    res.status(200).json({
        total: personagens.length,
        personagens: resultado
    })
}

const getPersonagensId = (req, res) =>{

    const id = parseInt(req.params.id)

    const personagem = personagens.find(p => p.id ===id)

    if(personagem){
        res.status(200).json(personagem)
    } else {
        res.status(400).json({
            message: "brinquedo não encontrado"
        })
    }
}

const createPersonagem = (req, res) =>{
    const { nome, tipo, anoFabricacao, cor, quantidadeEstoque} = req.body;

    if(!nome || !tipo || !anoFabricacao){
        return res.status(400).json({
            sucess: false,
            message: "Nome, Tipo e Ano de Fabricação são obrigatórios"
        })
    }

    const novoPersonagem = {
        id: personagens.length+1,
        nome: nome,
        tipo: tipo,
        anoFabricacao: anoFabricacao,
        co: cor,
        quantidadeEstoque: quantidadeEstoque
    };

    personagens.push(novoPersonagem)

    res.status(200).json({
        sucess: true,
        message: "Nova Personagem foi adicionado(a)"
    })
}

const deletePersonagem = (req, res) =>{
    const id = parseInt(req.params.id);

    const personagemParaRemover = personagens.find(p => p.id === id)

    if(!personagemParaRemover){
        return res.status(404).json({
            sucess: false,
            message: "Esse Brinquedão não existe"
        })
    }

    const personagensFilter = personagens.filter(personagem => personagem .id !== id);

    personagens.splice(0, personagens.length, ...personagensFilter);
    
    res.status(200).json({
        sucess: true,
        message: "Brinquedo deletado com sucesso",
        personagemRemovido: personagemParaRemover
    })
}


export{ getAllPersonagens, getPersonagensId, createPersonagem, deletePersonagem}