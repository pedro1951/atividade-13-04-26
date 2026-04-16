import Produto from "../models/ProductsModel.js";
import ProductRepository from "../repositories/productsRepository.js";
import categoryRepositories from "../repositories/categoryRepositories.js";
import {validarCamposObrigatorios, validarPreco, validarEstoque} from "../validators/ProductsValidator.js";

class ProdutoService {
    async listar() {
        return await ProductRepository.getAllproduct()
    
    }

    async criarProduto(data) {
        validarCamposObrigatorios(data)
        
        validarPreco(data)
        validarEstoque(data)

        let categoria = await categoryRepositories.getById(data.categoria_id);

        if(!categoria) {
            throw new Error("categoria nao existe")
        }

        if (categoria.status === 0) {
            throw new Error("nao e possivel cadastrar produto em categoria desativada")
        }

        if (data.destaque) {
            const totalDestaque = await ProductRepository.countDestaques();

            if (totalDestaque >= 5) {
                throw new Error('limite de produto em destaque foi atingido');
                
            }
        }
        const produto = new Produto(data);

        return await ProductRepository.createProduct(produto);
    }

    async atualizar(id, data) {
        if (!id) {
            throw new Error("id do produto e obrigatorio")
        }

        const produtoAtual = await ProductRepository.getByld(id);

        if(!produtoAtual) {
            throw new Error("produto nao encontrado")
        }

        if(data.categoria_id) {
            const categoria = await categoryRepositories.getById(data.categoria_id)

            if(!categoria || categoria.status === 0) {
                throw new Error('categoria invalida ou desativada')
            }
        }

        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        if (data.destaque && !produtoAtual.destaque) {
            const totalDestaque = await ProductRepository.countDestaques();

            if (totalDestaque >= 5 ) {
                throw new Error("limite de produto em destaque atingido")
            }
        }

        const produto = new Produto(data);
     return await ProductRepository.updateProduct(id, produto);

    }
 async deletar(id) {
        if (!id) {
            throw new Error("id do produto é obrigatório")
        }

        return await ProductRepository.deleteProduct(id)
    }
}

export default new ProdutoService();