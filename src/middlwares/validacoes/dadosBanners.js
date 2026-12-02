import {validarTitulo} from './dados/trabalho-voluntario/titulo.js'
import { validarDescricao } from './dados/global/descricao.js';
import { validarId} from "./dados/global/id.js"


export function validarIdBanner(req, res, next) {
  const { id } = req.params;

  const erro = validarId(id);

  if (erro) return res.status(400).json({ erro });

  next();
}

export function dadosBanner(req, res, next) {

    if (!req.body) {
      return res.status(400).json({
        erro: "O corpo da requisição não foi informado.",
      });
    }
    
  const dados = {
    titulo: req.body.titulo,
    alt: req.body.alt
  };

  const erro =
    validarTitulo(dados.titulo) ||
    validarDescricao(dados.alt) 
  if (erro) {
    console.log("Erro de validação:", erro);
    return res.status(400).json({ erro });
  }

  next();
}