from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Float, Text
from sqlalchemy.orm import relationship
from database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    price = Column(Float)
    image_url = Column(String)
    category = Column(String, index=True)
    
class ServiceApplication(Base):
    __tablename__ = "service_applications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True) # Keycloak user ID
    service_name = Column(String, index=True)
    description = Column(Text)
    status = Column(String, default="Pending") # Pending, Approved, Rejected

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    total_price = Column(Float)
    status = Column(String, default="Completed")
