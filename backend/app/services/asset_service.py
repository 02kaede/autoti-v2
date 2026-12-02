from sqlalchemy.orm import Session
from app.models.tables import Ativo, AtivoFuncionario
from app.schemas.schemas import AtivoCreate, AtivoVincular

class AssetService:
    @staticmethod
    def get_all(db: Session):
        return db.query(Ativo).order_by(Ativo.nome).all()

    @staticmethod
    def create(db: Session, ativo: AtivoCreate):
        db_ativo = Ativo(**ativo.model_dump())
        db.add(db_ativo)
        db.commit()
        db.refresh(db_ativo)
        return db_ativo

    @staticmethod
    def vincular_ativo(db: Session, vinculo: AtivoVincular):
        # Check if asset exists
        ativo = db.query(Ativo).filter(Ativo.id == vinculo.id_ativo).first()
        if not ativo:
            return None
        
        # Check if employee exists
        from ..models.tables import Funcionario
        funcionario = db.query(Funcionario).filter(Funcionario.matricula == vinculo.matricula_funcionario).first()
        if not funcionario:
            return None

        db_vinculo = AtivoFuncionario(
            id_ativo=vinculo.id_ativo,
            matricula_funcionario=vinculo.matricula_funcionario,
            dt_inicio=vinculo.dt_inicio,
            dt_fim=vinculo.dt_fim
        )
        db.add(db_vinculo)
        db.commit()
        db.refresh(db_vinculo)
        return db_vinculo

    @staticmethod
    def get_ativos_by_employee(db: Session, matricula: str):
        return db.query(AtivoFuncionario).filter(AtivoFuncionario.matricula_funcionario == matricula).all()
