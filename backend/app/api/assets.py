from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.services.asset_service import AssetService
from app.schemas.schemas import Ativo, AtivoCreate, AtivoVincular

router = APIRouter(prefix="/ativos", tags=["Ativos"])

@router.get("/", response_model=list[Ativo])
def read_ativos(db: Session = Depends(get_db)):
    return AssetService.get_all(db)

@router.post("/", response_model=Ativo)
def create_ativo(ativo: AtivoCreate, db: Session = Depends(get_db)):
    return AssetService.create(db, ativo)

@router.post("/vincular")
def vincular_ativo(vinculo: AtivoVincular, db: Session = Depends(get_db)):
    result = AssetService.vincular_ativo(db, vinculo)
    if not result:
        raise HTTPException(status_code=400, detail="Ativo ou Funcionário não encontrado")
    return {"message": "Ativo vinculado com sucesso"}
