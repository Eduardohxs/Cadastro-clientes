export interface Cliente {
  id?: number;
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  endereco: string;
  cidade: string;
  estado: string;
  cep: string;
  dataNascimento: string;
  observacoes: string;
  status: 'ativo' | 'inativo';
  dataCadastro: string;
}

