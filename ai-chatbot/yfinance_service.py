# # yfinance_service.py

# import yfinance as yf

# def get_stock_price(ticker):
#     try:
#         stock = yf.Ticker(ticker)
#         data = stock.history(period="1d")
#         if data.empty:
#             return f"No data found for ticker: {ticker}"
#         last_price = data['Close'].iloc[-1]
#         return f"The current price of {ticker} is ${last_price:.2f}"
#     except Exception as e:
#         return f"[YFinance Error] {e}"
