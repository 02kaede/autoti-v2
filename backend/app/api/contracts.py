from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.services.contract_service import ContractService
from app.schemas.schemas import Contrato, ContratoCreate

router = APIRouter(prefix="/contratos", tags=["Contratos"])

@router.get("/", response_model=list[Contrato])
def read_contratos(fornecedor: str = None, db: Session = Depends(get_db)):
    return ContractService.get_all(db, fornecedor)

@router.post("/", response_model=Contrato)
def create_contrato(contrato: ContratoCreate, db: Session = Depends(get_db)):
    return ContractService.create(db, contrato)
