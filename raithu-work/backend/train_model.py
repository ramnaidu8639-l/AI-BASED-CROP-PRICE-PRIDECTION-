from app import app
from database import init_db
from ml.predictor import train_model

if __name__ == "__main__":
    init_db(app)
    print(train_model())
