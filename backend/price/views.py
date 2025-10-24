from django.shortcuts import render
from django.template.context_processors import request
from rest_framework.response import Response
from rest_framework.views import APIView
import requests

class CryptoPrice(APIView):
    def get(self,request ,coin_id):
        url = f"https://api.coingecko.com/api/v3/coins/{coin_id}"
        r = requests.get(url)
        if r.status_code != 200:
            return Response({"Error":"Invalid Coin Id"})
        data = r.json()
        return Response({
            "name": data['name'],
            "symbol": data['symbol'],
            "price_usd": data["market_data"]["current_price"]["usd"]
        })
