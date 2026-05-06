from pydantic import BaseModel
from typing import List, Optional

class ProductBase(BaseModel):
    title: str
    description: str
    price: float
    image_url: str
    category: str

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: int
    class Config:
        orm_mode = True

class ServiceApplicationBase(BaseModel):
    service_name: str
    description: str

class ServiceApplicationCreate(ServiceApplicationBase):
    pass

class ServiceApplication(ServiceApplicationBase):
    id: int
    user_id: str
    status: str
    class Config:
        orm_mode = True

class OrderBase(BaseModel):
    total_price: float

class OrderCreate(OrderBase):
    pass

class Order(OrderBase):
    id: int
    user_id: str
    status: str
    class Config:
        orm_mode = True
