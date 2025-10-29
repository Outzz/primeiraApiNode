export class Plano {
  private id: string;
  private nome: string;
  private descricao: string;
  private valor: number;
  private duracaoMeses: number;
  private ativo: boolean;

  constructor(
    id: string,
    nome: string,
    descricao: string,
    valor: number,
    duracaoMeses: number,
    ativo: boolean = true
  ) {
    this.id = id;
    this.nome = nome;
    this.descricao = descricao;
    this.valor = valor;
    this.duracaoMeses = duracaoMeses;
    this.ativo = ativo;
  }

  // Getters
  getId(): string {
    return this.id;
  }

  getNome(): string {
    return this.nome;
  }

  getDescricao(): string {
    return this.descricao;
  }

  getValor(): number {
    return this.valor;
  }

  getDuracaoMeses(): number {
    return this.duracaoMeses;
  }

  isAtivo(): boolean {
    return this.ativo;
  }

  // Setters
  setNome(nome: string): void {
    this.nome = nome;
  }

  setDescricao(descricao: string): void {
    this.descricao = descricao;
  }

  setValor(valor: number): void {
    this.valor = valor;
  }

  setDuracaoMeses(duracaoMeses: number): void {
    this.duracaoMeses = duracaoMeses;
  }

  setAtivo(ativo: boolean): void {
    this.ativo = ativo;
  }
}