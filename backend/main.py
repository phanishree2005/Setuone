from fastapi import FastAPI, Depends, HTTPException, Header, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import models, schemas, database
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="SetuOne API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock Keycloak auth dependency for dev
async def get_current_user(authorization: str = Header(None)):
    if not authorization:
        raise HTTPException(status_code=401, detail="Not authenticated")
    # In a real app, validate JWT with keycloak here
    # Mock user object based on token string (e.g., "Bearer user-token")
    if "admin" in authorization:
        return {"sub": "admin-123", "roles": ["admin"]}
    elif "clerk" in authorization:
        return {"sub": "clerk-123", "roles": ["clerk"]}
    return {"sub": "user-123", "roles": ["user"]}

@app.get("/")
def read_root():
    return {"message": "Welcome to SetuOne API"}

import base64

def get_svg_data_uri(text):
    colors = ['#0ea5e9', '#14b8a6', '#8b5cf6', '#f59e0b', '#ec4899', '#3b82f6', '#10b981']
    import random
    bg_color = random.choice(colors)
    short_text = " ".join(text.split()[:2])
    svg = f'<svg width="500" height="500" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="{bg_color}"/><text x="50%" y="50%" font-family="sans-serif" font-size="30" font-weight="bold" fill="white" text-anchor="middle" dy=".3em">{short_text}</text></svg>'
    b64 = base64.b64encode(svg.encode('utf-8')).decode('utf-8')
    return f"data:image/svg+xml;base64,{b64}"

@app.get("/products", response_model=List[schemas.Product])
def get_products(db: Session = Depends(get_db)):
    products = db.query(models.Product).all()
    # Mock data if empty or very few
    if len(products) < 50:
        categories = ['Electronics', 'Accessories', 'Home', 'Fashion', 'Sports']
        adjectives = ['Premium', 'Minimalist', 'Smart', 'Ergonomic', 'Modern', 'Sleek', 'Durable']
        items = ['Watch', 'Headphones', 'Lamp', 'Keyboard', 'Mouse', 'Chair', 'Desk', 'Bag']
        
        mock_products = []
        import random
        random.seed(42) # For consistent images
        
        for i in range(1, 55):
            cat = random.choice(categories)
            title = f"{random.choice(adjectives)} {random.choice(items)}"
            mock_products.append(
                models.Product(
                    title=title, 
                    description=f"A high quality, beautifully designed {title.lower()} for your daily needs.", 
                    price=round(random.uniform(19.99, 499.99), 2), 
                    image_url=get_svg_data_uri(title), 
                    category=cat
                )
            )
        db.add_all(mock_products)
        db.commit()
        products = db.query(models.Product).all()
    return products

@app.post("/products", response_model=schemas.Product)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    if "admin" not in current_user.get("roles", []):
        raise HTTPException(status_code=403, detail="Not authorized")
    db_product = models.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@app.post("/apply-service", response_model=schemas.ServiceApplication)
def apply_service(application: schemas.ServiceApplicationCreate, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    db_application = models.ServiceApplication(**application.dict(), user_id=current_user["sub"])
    db.add(db_application)
    db.commit()
    db.refresh(db_application)
    return db_application

@app.get("/applications", response_model=List[schemas.ServiceApplication])
def get_applications(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    roles = current_user.get("roles", [])
    if "admin" in roles or "clerk" in roles:
        return db.query(models.ServiceApplication).all()
    return db.query(models.ServiceApplication).filter(models.ServiceApplication.user_id == current_user["sub"]).all()

@app.put("/applications/{app_id}/status")
def update_application_status(app_id: int, status: str, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    roles = current_user.get("roles", [])
    if "admin" not in roles and "clerk" not in roles:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    application = db.query(models.ServiceApplication).filter(models.ServiceApplication.id == app_id).first()
    if not application:
        raise HTTPException(status_code=404, detail="Application not found")
        
    application.status = status
    db.commit()
    return {"status": "Updated", "new_status": status}
    
@app.post("/orders", response_model=schemas.Order)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    db_order = models.Order(**order.dict(), user_id=current_user["sub"])
    db.add(db_order)
    db.commit()
    db.refresh(db_order)
    return db_order

@app.get("/orders", response_model=List[schemas.Order])
def get_orders(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    return db.query(models.Order).filter(models.Order.user_id == current_user["sub"]).all()
