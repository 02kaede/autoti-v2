from sqlalchemy.orm import Session
from app.models.tables import Funcionario
from app.schemas.schemas import FuncionarioCreate

class EmployeeService:
    @staticmethod
    def get_all(db: Session, status: str = None, cliente: str = None):
        query = db.query(Funcionario)
        if status:
            query = query.filter(Funcionario.status == status)
        if cliente:
            query = query.filter(Funcionario.cliente_alocado == cliente)
        return query.order_by(Funcionario.nome).all()

    @staticmethod
    def get_by_matricula(db: Session, matricula: str):
        return db.query(Funcionario).filter(Funcionario.matricula == matricula).first()

    @staticmethod
    def create(db: Session, funcionario: FuncionarioCreate):
        db_funcionario = Funcionario(**funcionario.model_dump())
        db.add(db_funcionario)
        db.commit()
        db.refresh(db_funcionario)
        return db_funcionario
