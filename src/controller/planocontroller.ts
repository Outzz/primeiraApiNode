import { app } from "../server";
import { PlanoService } from "../service/planoservice";

export function PlanoController() {
  const service = new PlanoService();

  // Listar todos os planos
  app.get("/planos", (req, res) => {
    const planos = service.listarPlanos();

    const planosFormatados = planos.map((plano) => ({
      id: plano.getId(),
      nome: plano.getNome(),
      descricao: plano.getDescricao(),
      valor: plano.getValor(),
      duracaoMeses: plano.getDuracaoMeses(),
      ativo: plano.isAtivo(),
    }));

    res.json(planosFormatados);
  });

  // Listar apenas planos ativos
  app.get("/planos/ativos", (req, res) => {
    const planos = service.listarPlanosAtivos();

    const planosFormatados = planos.map((plano) => ({
      id: plano.getId(),
      nome: plano.getNome(),
      descricao: plano.getDescricao(),
      valor: plano.getValor(),
      duracaoMeses: plano.getDuracaoMeses(),
    }));

    res.json(planosFormatados);
  });

  // Buscar plano por ID
  app.get("/planos/:id", (req, res) => {
    try {
      const { id } = req.params;
      const plano = service.buscarPlanoPorId(id);

      res.json({
        id: plano.getId(),
        nome: plano.getNome(),
        descricao: plano.getDescricao(),
        valor: plano.getValor(),
        duracaoMeses: plano.getDuracaoMeses(),
        ativo: plano.isAtivo(),
      });
    } catch (e: any) {
      return res.status(404).json({ erro: e.message });
    }
  });

  // Criar novo plano
  app.post("/planos", (req, res) => {
    try {
      const dadosPlano = req.body;
      const novoPlano = service.criarPlano(dadosPlano);

      res.status(201).json({
        status: "Plano criado com sucesso",
        id: novoPlano.getId(),
      });
    } catch (e: any) {
      return res.status(400).json({ erro: e.message });
    }
  });

  // Editar plano
  app.put("/planos/:id", (req, res) => {
    try {
      const { id } = req.params;
      const dados = req.body;
      const planoAtualizado = service.editarPlano(id, dados);

      res.json({
        status: "Plano atualizado com sucesso",
        dados: {
          id: planoAtualizado.getId(),
          nome: planoAtualizado.getNome(),
          descricao: planoAtualizado.getDescricao(),
          valor: planoAtualizado.getValor(),
          duracaoMeses: planoAtualizado.getDuracaoMeses(),
          ativo: planoAtualizado.isAtivo(),
        },
      });
    } catch (e: any) {
      return res.status(404).json({ erro: e.message });
    }
  });

  // Deletar plano
  app.delete("/planos/:id", (req, res) => {
    try {
      const { id } = req.params;
      service.deletarPlano(id);

      res.json({
        status: "Plano deletado com sucesso",
      });
    } catch (e: any) {
      return res.status(404).json({ erro: e.message });
    }
  });

  // Desativar plano (soft delete)
  app.patch("/planos/:id/desativar", (req, res) => {
    try {
      const { id } = req.params;
      const planoDesativado = service.desativarPlano(id);

      res.json({
        status: "Plano desativado com sucesso",
        id: planoDesativado.getId(),
      });
    } catch (e: any) {
      return res.status(404).json({ erro: e.message });
    }
  });

  // Buscar planos por faixa de valor
  app.get("/planos/buscar/valor", (req, res) => {
    const { min, max } = req.query;

    if (!min || !max) {
      return res.status(400).json({
        erro: "Parâmetros 'min' e 'max' são obrigatórios",
      });
    }

    const valorMin = parseFloat(min as string);
    const valorMax = parseFloat(max as string);

    if (isNaN(valorMin) || isNaN(valorMax)) {
      return res.status(400).json({
        erro: "Valores devem ser numéricos",
      });
    }

    const planos = service.filtrarPlanosPorValor(valorMin, valorMax);

    const planosFormatados = planos.map((plano) => ({
      id: plano.getId(),
      nome: plano.getNome(),
      descricao: plano.getDescricao(),
      valor: plano.getValor(),
      duracaoMeses: plano.getDuracaoMeses(),
      ativo: plano.isAtivo(),
    }));

    res.json(planosFormatados);
  });
}