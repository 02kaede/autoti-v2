from sqlalchemy.orm import Session
from app.models.tables import Contrato
from app.schemas.schemas import ContratoCreate

class ContractService:
    @staticmethod
    def get_all(db: Session, fornecedor: str = None):
        query = db.query(Contrato)
        if fornecedor:
            query = query.filter(Contrato.fornecedor == fornecedor)
        return query.order_by(Contrato.dt_inicio).all()

    @staticmethod
    def create(db: Session, contrato: ContratoCreate):
        db_contrato = Contrato(**contrato.model_dump())
        db.add(db_contrato)
        db.commit()
        db.refresh(db_contrato)
        return db_contrato
