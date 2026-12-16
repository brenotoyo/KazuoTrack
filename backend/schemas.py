from datetime import date
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class CategoryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=60)
    kind: Literal["income", "expense"]
    color: str = "#3B82F6"


class CategoryOut(CategoryCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int


class TransactionCreate(BaseModel):
    description: str = Field(min_length=1, max_length=120)
    amount: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    kind: Literal["income", "expense"]
    date: date
    category_id: int


class TransactionOut(TransactionCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int
    category: CategoryOut


class Summary(BaseModel):
    income: Decimal
    expense: Decimal
    balance: Decimal