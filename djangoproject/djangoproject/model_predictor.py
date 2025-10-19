from django.conf import settings
import os
import pandas as pd
import pickle

model_path = os.path.join(settings.Base_DIR,'model.pkl')
with Open(model_path, 'rb') as f:
    model = pickle.load(f)
    
def predict_yield(temperature, rainfall, sunshine):
    new_data = pd.DataFrame({
        'temperature_celsius': [temperature],
        'rainfall_mm': [rainfall],
        'sunshine_hours': [sunshine]
        
    })
    
    prediction = model.predict(new_data)
    return prediction[0]
from rest_framework.views import APIView
from res_Framework.response import response
from .model_predictor import predict_yield

class PredictYieldView(APIView):
    def post(self, request):
        temperature = request.data.get('temperature')
        rainfall = request.data.get('raunfall')
        sunshine = request.data.get('sunshine')
        
        if temperature and rainfall and sunshine:
            prediction = predict_yield(float(temperature), float(rainfall), float(sunshine))
            return Response ({'predicted_yield_kg': prediction          
            })
        return response({'error': 'missing input data'}, status=400)    