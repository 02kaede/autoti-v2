from pydantic import BaseModel
from typing import Optional
from datetime import date

class FuncionarioBase(BaseModel):
    matricula: str
    cliente_alocado: Optional[str] = None
    nome: str
    email: Optional[str] = None
    departamento: Optional[str] = None
    cargo: Optional[str] = None
    dt_admissao: Optional[str] = None
    dt_desligamento: Optional[str] = None
    status: str

class FuncionarioCreate(FuncionarioBase):
    pass

class Funcionario(FuncionarioBase):
    id: int

    class Config:
        from_attributes = True

class ContratoBase(BaseModel):
    cod_contrato: str
    fornecedor: str
    objeto: Optional[str] = None
    valor: Optional[float] = None
    cnpj: Optional[str] = None
    dt_vencimento: Optional[str] = None
    vl_total: Optional[float] = None
    valor_mensal: Optional[float] = None
    cond_pagamento: Optional[str] = None
    dt_inicio: Optional[str] = None
    dt_fim: Optional[str] = None
    status: str = "ativo"
    tipo_servico: Optional[str] = None

class ContratoCreate(ContratoBase):
    pass

class Contrato(ContratoBase):
    id: int

    class Config:
        from_attributes = True

class AtivoBase(BaseModel):
    nome: str
    marca: Optional[str] = None
    modelo: Optional[str] = None
    fornecedor: Optional[str] = None
    num_serie: Optional[str] = None
    status: str

class AtivoCreate(AtivoBase):
    pass

class Ativo(AtivoBase):
    id: int

    class Config:
        from_attributes = True

class AtivoVincular(BaseModel):
    id_ativo: int
    matricula_funcionario: str
    dt_inicio: str
    dt_fim: Optional[str] = None
