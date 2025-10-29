import { Plano } from "../model/plano";
import { randomUUID } from "crypto";

export class PlanoService {
  private planos: Plano[] = [];

  constructor() {
    // Planos de exemplo (opcional)
    this.planos = [
      new Plano(
        randomUUID(),
        "Plano Mensal",
        "Acesso completo à academia por 1 mês",
        99.90,
        1,
        true
      ),
      new Plano(
        randomUUID(),
        "Plano Trimestral",
        "Acesso completo à academia por 3 meses",
        249.90,
        3,
        true
      ),
      new Plano(
        randomUUID(),
        "Plano Anual",
        "Acesso completo à academia por 12 meses",
        899.90,
        12,
        true
      ),
    ];
  }

  listarPlanos(): Plano[] {
    return this.planos;
  }

  listarPlanosAtivos(): Plano[] {
    return this.planos.filter((plano) => plano.isAtivo());
  }

  criarPlano(dados: {
    nome: string;
    descricao: string;
    valor: number;
    duracaoMeses: number;
  }): Plano {
    const { nome, descricao, valor, duracaoMeses } = dados;

    // Validações
    if (!nome || nome.trim().length === 0) {
      throw new Error("Nome do plano é obrigatório");
    }

    if (!valor || valor <= 0) {
      throw new Error("Valor deve ser maior que zero");
    }

    if (!duracaoMeses || duracaoMeses <= 0) {
      throw new Error("Duração deve ser maior que zero");
    }

    // Verifica se já existe plano com mesmo nome
    const planoExistente = this.planos.find(
      (p) => p.getNome().toLowerCase() === nome.toLowerCase()
    );

    if (planoExistente) {
      throw new Error("Já existe um plano com este nome");
    }

    const novoPlano = new Plano(
      randomUUID(),
      nome,
      descricao || "",
      valor,
      duracaoMeses,
      true
    );

    this.planos.push(novoPlano);
    return novoPlano;
  }

  buscarPlanoPorId(id: string): Plano {
    const plano = this.planos.find((p) => p.getId() === id);

    if (!plano) {
      throw new Error("Plano não encontrado");
    }

    return plano;
  }

  editarPlano(
    id: string,
    dados: {
      nome?: string;
      descricao?: string;
      valor?: number;
      duracaoMeses?: number;
      ativo?: boolean;
    }
  ): Plano {
    const plano = this.buscarPlanoPorId(id);

    if (dados.nome !== undefined) {
      if (dados.nome.trim().length === 0) {
        throw new Error("Nome do plano não pode ser vazio");
      }
      plano.setNome(dados.nome);
    }

    if (dados.descricao !== undefined) {
      plano.setDescricao(dados.descricao);
    }

    if (dados.valor !== undefined) {
      if (dados.valor <= 0) {
        throw new Error("Valor deve ser maior que zero");
      }
      plano.setValor(dados.valor);
    }

    if (dados.duracaoMeses !== undefined) {
      if (dados.duracaoMeses <= 0) {
        throw new Error("Duração deve ser maior que zero");
      }
      plano.setDuracaoMeses(dados.duracaoMeses);
    }

    if (dados.ativo !== undefined) {
      plano.setAtivo(dados.ativo);
    }

    return plano;
  }

  deletarPlano(id: string): void {
    const index = this.planos.findIndex((p) => p.getId() === id);

    if (index === -1) {
      throw new Error("Plano não encontrado");
    }

    this.planos.splice(index, 1);
  }

  // Soft delete - apenas desativa o plano
  desativarPlano(id: string): Plano {
    const plano = this.buscarPlanoPorId(id);
    plano.setAtivo(false);
    return plano;
  }

  filtrarPlanosPorValor(valorMin: number, valorMax: number): Plano[] {
    return this.planos.filter(
      (p) => p.getValor() >= valorMin && p.getValor() <= valorMax
    );
  }
}