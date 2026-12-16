from decimal import Decimal

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

import models
import schemas
from database import get_db

router = APIRouter(prefix="/transactions", tags=["transactions"])


@router.post("", response_model=schemas.TransactionOut, status_code=201)
def create_transaction(payload: schemas.TransactionCreate, db: Session = Depends(get_db)):
    category = db.get(models.Category, payload.category_id)
    if category is None:
        raise HTTPException(status_code=404, detail="Categoria não encontrada")
    if category.kind != payload.kind:
        raise HTTPException(
            status_code=422,
            detail="O tipo da transação não corresponde ao tipo da categoria",
        )

    transaction = models.Transaction(**payload.model_dump())
    db.add(transaction)
    db.commit()
    db.refresh(transaction)
    return transaction


@router.get("", response_model=list[schemas.TransactionOut])
def list_transactions(db: Session = Depends(get_db)):
    stmt = (
        select(models.Transaction)
        .options(selectinload(models.Transaction.category))
        .order_by(models.Transaction.date.desc(), models.Transaction.id.desc())
    )
    return db.scalars(stmt).all()


@router.get("/summary", response_model=schemas.Summary)
def get_summary(db: Session = Depends(get_db)):
    transactions = db.scalars(select(models.Transaction)).all()
    income = sum((t.amount for t in transactions if t.kind == "income"), Decimal("0"))
    expense = sum((t.amount for t in transactions if t.kind == "expense"), Decimal("0"))
    return schemas.Summary(income=income, expense=expense, balance=income - expense)