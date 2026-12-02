from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.db import get_db
from app.services.employee_service import EmployeeService
from app.schemas.schemas import Funcionario, FuncionarioCreate

router = APIRouter(prefix="/funcionarios", tags=["Funcionários"])

@router.get("/", response_model=list[Funcionario])
def read_funcionarios(status: str = None, cliente: str = None, db: Session = Depends(get_db)):
    return EmployeeService.get_all(db, status, cliente)

@router.post("/", response_model=Funcionario)
def create_funcionario(funcionario: FuncionarioCreate, db: Session = Depends(get_db)):
    return EmployeeService.create(db, funcionario)

@router.get("/{matricula}", response_model=Funcionario)
def read_funcionario(matricula: str, db: Session = Depends(get_db)):
    funcionario = EmployeeService.get_by_matricula(db, matricula)
    if not funcionario:
        raise HTTPException(status_code=404, detail="Funcionário não encontrado")
    return funcionario
