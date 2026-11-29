import {validarTitulo} from './dados/trabalho-voluntario/titulo.js'
import { validarDescricao } from './dados/global/descricao.js';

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