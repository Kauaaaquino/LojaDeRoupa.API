export interface IProduto {
  _id: string;
  nome: string;
  preco: number;
  categoria?: string;
  marca?: string;
  descricao?: string;
  createdAt?: Date;
  exclusivo?: boolean;
  imagens?: string[];
  imagem?: string;
  tamanhos?: string[];
}