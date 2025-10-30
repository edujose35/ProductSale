import { useEffect, useState } from "react";
import api from "../api";

interface Produto {
    id?: number;
    nome: string;
    preco: number;
}

export function ProdutoList() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState<number>(0);

    async function carregarProdutos() {
        const res = await api.get<Produto[]>("/produtos");
        setProdutos(res.data);
    }

    async function adicionarProduto() {
        await api.post("/produtos", { nome, preco });
        setNome("");
        setPreco(0);
        carregarProdutos();
    }

    async function removerProduto(id: number) {
        await api.delete(`/produtos/${id}`);
        carregarProdutos();
    }

    useEffect(() => {
        carregarProdutos();
    }, []);

    return (
        <div style={{ margin: "2rem" }}>
            <h2>🛒 Produtos</h2>
            <input
                placeholder="Nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
            <input
                type="number"
                placeholder="Preço"
                value={preco}
                onChange={(e) => setPreco(Number(e.target.value))}
            />
            <button onClick={adicionarProduto}>Adicionar</button>

            <ul>
                {produtos.map((p) => (
                    <li key={p.id}>
                        {p.nome} - R$ {p.preco.toFixed(2)}{" "}
                        <button onClick={() => removerProduto(p.id!)}>❌</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
