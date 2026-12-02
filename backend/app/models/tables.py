from sqlalchemy import Column, Integer, String, Float, ForeignKey, Date, DateTime
from sqlalchemy.orm import relationship
from .core.db import Base

class Funcionario(Base):
    __tablename__ = "funcionarios"

    id = Column(Integer, primary_key=True, index=True)
    matricula = Column(String, unique=True, nullable=False, index=True)
    cliente_alocado = Column(String)
    nome = Column(String, nullable=False)
    email = Column(String)
    departamento = Column(String)
    cargo = Column(String)
    dt_admissao = Column(String) # Storing as String to maintain compatibility with current logic, will migrate to Date later
    dt_desligamento = Column(String)
    status = Column(String, nullable=False)

    ativos = relationship("AtivoFuncionario", back_populates="funcionario")

class Contrato(Base):
    __tablename__ = "contratos"

    id = Column(Integer, primary_key=True, index=True)
    cod_contrato = Column(String, unique=True, nullable=False, index=True)
    fornecedor = Column(String, nullable=False)
    objeto = Column(String)
    valor = Column(Float)
    cnpj = Column(String)
    dt_vencimento = Column(String)
    vl_total = Column(Float)
    valor_mensal = Column(Float)
    cond_pagamento = Column(String)
    dt_inicio = Column(String)
    dt_fim = Column(String)
    status = Column(String, default="ativo")
    tipo_servico = Column(String)

class Ativo(Base):
    __tablename__ = "ativos"

    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String)
    marca = Column(String)
    modelo = Column(String)
    fornecedor = Column(String)
    num_serie = Column(String)
    status = Column(String)

    vinculos = relationship("AtivoFuncionario", back_populates="ativo")

class AtivoFuncionario(Base):
    __tablename__ = "ativos_funcionarios"

    id = Column(Integer, primary_key=True, index=True)
    id_ativo = Column(Integer, ForeignKey("ativos.id"), nullable=False)
    matricula_funcionario = Column(String, ForeignKey("funcionarios.matricula"), nullable=False)
    dt_inicio = Column(String)
    dt_fim = Column(String)

    funcionario = relationship("Funcionario", back_populates="ativos")
    ativo = relationship("Ativo", back_populates="vinculos")
