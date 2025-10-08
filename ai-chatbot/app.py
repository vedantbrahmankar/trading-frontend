# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import pickle, json
# from pycoingecko import CoinGeckoAPI

# app = Flask(__name__)
# CORS(app)

# model = pickle.load(open("trained_model/model.pkl", "rb"))
# vectorizer = pickle.load(open("trained_model/vectorizer.pkl", "rb"))
# intents = pickle.load(open("trained_model/intents.pkl", "rb"))
# cg = CoinGeckoAPI()

# def fetch_price(coin):
#     data = cg.get_price(ids=coin, vs_currencies="inr,usd", include_24hr_change=True)
#     c = data.get(coin, {})
#     return f"{coin.capitalize()}: ₹{c.get('inr')} / ${c.get('usd')} (24h change: {c.get('usd_24h_change'):.2f}%)"

# def fetch_market_trend():
#     change = cg.get_global()["data"]["market_cap_change_percentage_24h_usd"]
#     trend_symbol = "📈 Up" if change > 0 else "📉 Down"
#     return f"Global crypto market is {trend_symbol} by {abs(change):.2f}% in the last 24h."

# def investment_guide():
#     return (
#         "🔰 Beginner Crypto Guide:\n"
#         "1. Choose a regulated exchange (Binance, Coinbase, WazirX).\n"
#         "2. Complete KYC & secure account.\n"
#         "3. Deposit funds (UPI/bank transfer).\n"
#         "4. Start with BTC/ETH; invest responsibly.\n"
#         "5. Use secure wallets (hardware/software).\n"
#         "6. Keep learning & manage risks."
#     )

# @app.route("/chat", methods=["POST"])
# def chat():
#     msg = request.json.get("message", "").lower()
#     if not msg:
#         return jsonify({"reply": "Please enter a message."})

#     coins = {"btc": "bitcoin", "bitcoin": "bitcoin", "eth": "ethereum", "ethereum": "ethereum", "doge": "dogecoin", "dogecoin": "dogecoin"}
#     for key, coin in coins.items():
#         if key in msg and "price" in msg:
#             return jsonify({"reply": fetch_price(coin)})

#     if "market" in msg or "trend" in msg:
#         return jsonify({"reply": fetch_market_trend()})

#     if any(keyword in msg for keyword in ["invest", "start trading", "learn crypto", "how to invest"]):
#         return jsonify({"reply": investment_guide()})

#     vec = vectorizer.transform([msg])
#     tag = model.predict(vec)[0]
#     for intent in intents["intents"]:
#         if intent["tag"] == tag:
#             return jsonify({"reply": intent["responses"][0]})

#     return jsonify({"reply": "Sorry, I didn’t understand that—ask me about crypto prices, investing, wallets, exchanges, or regulations."})

# if __name__ == "__main__":
#     app.run(port=5000, debug=True)
from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle, json, requests, csv
from datetime import datetime
from pycoingecko import CoinGeckoAPI
from deep_translator import GoogleTranslator

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])

model = pickle.load(open("trained_model/model.pkl", "rb"))
vectorizer = pickle.load(open("trained_model/vectorizer.pkl", "rb"))
intents = pickle.load(open("trained_model/intents.pkl", "rb"))
cg = CoinGeckoAPI()

ALPHA_KEY = "DFLKCKUP83O8Q1U9"
CHAT_LOG = "chat_logs.csv"

# Ensure CSV has header
with open(CHAT_LOG, "a", newline="") as f:
    writer = csv.writer(f)
    if f.tell() == 0:
        writer.writerow(["timestamp", "session", "user", "bot"])

def translate_to_english(text):
    return GoogleTranslator(source='auto', target='en').translate(text)

def save_log(session, user_msg, bot_msg):
    with open(CHAT_LOG, "a", newline="", encoding="utf-8") as f:
        csv.writer(f).writerow([datetime.now(), session, user_msg, bot_msg])

def preserve_coin_names(text):
    coins = cg.get_coins_list()
    coin_keywords = [coin["id"].lower() for coin in coins] + [coin["symbol"].lower() for coin in coins] + [coin["name"].lower() for coin in coins]
    found = []
    for word in text.lower().split():
        for coin in coin_keywords:
            if coin in word and coin not in found:
                found.append(coin)
    return found

def fetch_price_dynamic(msg):
    msg = msg.lower()
    priority_coins = {
        "btc": "bitcoin", "bitcoin": "bitcoin",
        "eth": "ethereum", "ethereum": "ethereum",
        "doge": "dogecoin", "dogecoin": "dogecoin",
        "sol": "solana", "bnb": "binancecoin",
        "matic": "matic-network", "ada": "cardano"
    }
    for key, coin_id in priority_coins.items():
        if key in msg:
            try:
                data = cg.get_price(ids=coin_id, vs_currencies="usd,inr", include_24hr_change=True)
                c = data.get(coin_id, {})
                return f"{coin_id.capitalize()}: ₹{c.get('inr')} / ${c.get('usd')} (24h change: {c.get('usd_24h_change'):.2f}%)"
            except:
                return "❌ Could not fetch price now."

    try:
        for coin in cg.get_coins_list():
            if coin["id"] in msg or coin["symbol"] in msg or coin["name"].lower() in msg:
                data = cg.get_price(ids=coin["id"], vs_currencies="usd,inr", include_24hr_change=True)
                c = data.get(coin["id"], {})
                return f"{coin['name'].capitalize()}: ₹{c.get('inr')} / ${c.get('usd')} (24h change: {c.get('usd_24h_change'):.2f}%)"
    except:
        return "❌ Could not fetch price now."
    return None

def fetch_market_trend():
    try:
        response = cg.get_global()
        change = response["data"].get("market_cap_change_percentage_24h_usd", 0)
        return f"Global market is {'📈 Up' if change > 0 else '📉 Down'} by {abs(change):.2f}% in 24h."
    except:
        return "🛑 Could not fetch market trend."

def investment_guide():
    return (
        "🪙 Crypto Investing Guide:\n"
        "1. Use trusted exchanges (Binance, WazirX).\n"
        "2. Verify identity (KYC).\n"
        "3. Start with known coins like BTC/ETH.\n"
        "4. Use secure wallets.\n"
        "5. Never invest blindly."
    )

def fetch_crypto_news():
    try:
        url = "https://cryptopanic.com/api/v1/posts/?auth_token=1edac5f9ecfee733e1c6830c8c9e02a9ad4bfc82&public=true"
        res = requests.get(url).json()
        return "\n\n".join([f"📰 {a['title']} - {a['url']}" for a in res["results"][:3]])
    except:
        return "🛑 Could not fetch news."

def fetch_indicator(symbol, indicator):
    base_url = "https://www.alphavantage.co/query"
    symbol = symbol.upper() + "USD"
    if indicator == "rsi":
        params = {
            "function": "RSI", "symbol": symbol, "interval": "60min",
            "time_period": 14, "series_type": "close", "apikey": ALPHA_KEY
        }
    elif indicator == "macd":
        params = {
            "function": "MACD", "symbol": symbol, "interval": "60min",
            "series_type": "close", "apikey": ALPHA_KEY
        }
    else:
        return "❌ Invalid indicator"

    response = requests.get(base_url, params=params).json()

    if "Technical Analysis: RSI" in response:
        val = list(response["Technical Analysis: RSI"].values())[0]["RSI"]
        return f"📈 RSI: {float(val):.2f}"
    elif "Technical Analysis: MACD" in response:
        d = list(response["Technical Analysis: MACD"].values())[0]
        return f"📊 MACD: {float(d['MACD']):.2f}, Signal: {float(d['MACD_Signal']):.2f}, Hist: {float(d['MACD_Hist']):.2f}"
    return "❌ Indicator data not found"

def generate_prediction(coin_id, symbol):
    try:
        price_data = cg.get_price(ids=coin_id, vs_currencies="usd,inr", include_24hr_change=True)
        change = price_data[coin_id]["usd_24h_change"]
        rsi_resp = fetch_indicator(symbol, "rsi")
        rsi_val = float(rsi_resp.split(":")[1].strip().split()[0]) if "RSI" in rsi_resp else None

        if rsi_val:
            if rsi_val < 30:
                status = "📉 Oversold – likely to bounce."
                direction = "📈 Likely to rise soon."
            elif rsi_val > 70:
                status = "🚀 Overbought – correction possible."
                direction = "📉 May fall."
            else:
                status = "⚖️ Neutral RSI – sideways movement."
                direction = "🔁 May go either way."
        else:
            status = "⚠️ RSI unavailable"
            direction = "❓"

        return (
            f"{coin_id.capitalize()} 24h Change: {change:.2f}%\n"
            f"{rsi_resp}\n\n{status}\n\n🧠 Prediction: {direction}"
        )
    except Exception as e:
        return f"❌ Could not generate prediction for {coin_id}"

def survey_top_risers():
    try:
        top_coins = cg.get_coins_markets(vs_currency="usd", order="market_cap_desc", per_page=10, page=1)
        results = []
        for coin in top_coins:
            name = coin["id"]
            symbol = coin["symbol"].upper()
            change = coin["price_change_percentage_24h"]
            rsi = fetch_indicator(symbol, "rsi")
            if "RSI" in rsi:
                rsi_val = float(rsi.split(":")[1].strip().split()[0])
                if rsi_val < 30 and change > 0:
                    note = "🔼 Potential rebound"
                elif rsi_val > 70 and change > 0:
                    note = "🚀 High momentum"
                else:
                    note = "🔁 Watch closely"
                results.append(f"🪙 {name.capitalize()} ({symbol}): {change:.2f}% | {rsi} | {note}")
        if not results:
            return "⚠️ No clear rising coins identified right now."
        return "\n\n".join(results[:3])
    except Exception as e:
        return "❌ Could not analyze market leaders."

@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    msg_orig = data.get("message", "")
    session = data.get("session", "guest")

    if not msg_orig.strip():
        return jsonify({"reply": "⚠️ Please enter a valid message."})

    coin_names = preserve_coin_names(msg_orig)
    msg = translate_to_english(msg_orig).lower()
    for coin in coin_names:
        if coin not in msg:
            msg += f" {coin}"

    if "market" in msg or "trend" in msg:
        reply = fetch_market_trend()
    elif any(k in msg for k in ["news", "headlines"]):
        reply = fetch_crypto_news()
    elif any(k in msg for k in ["invest", "start", "learn"]):
        reply = investment_guide()
    elif "rsi" in msg:
        symbol = next((s.upper() for s in ["btc", "eth", "doge", "sol", "ada", "matic", "bnb"] if s in msg), "BTC")
        reply = fetch_indicator(symbol, "rsi")
    elif "macd" in msg:
        symbol = next((s.upper() for s in ["btc", "eth", "doge", "sol", "ada", "matic", "bnb"] if s in msg), "BTC")
        reply = fetch_indicator(symbol, "macd")
    elif any(k in msg for k in ["rise", "fall", "tomorrow", "prediction", "forecast", "future"]):
        symbols_map = {
            "btc": "bitcoin", "bitcoin": "bitcoin",
            "eth": "ethereum", "ethereum": "ethereum",
            "doge": "dogecoin", "dogecoin": "dogecoin",
            "sol": "solana", "bnb": "binancecoin",
            "matic": "matic-network", "ada": "cardano"
        }
        matched = next(((k, v) for k, v in symbols_map.items() if k in msg), None)
        if matched:
            symbol = matched[0].upper()
            coin_id = matched[1]
            reply = generate_prediction(coin_id, symbol)
        else:
            reply = survey_top_risers()
    else:
        reply = fetch_price_dynamic(msg)
        if not reply:
            vec = vectorizer.transform([msg])
            tag = model.predict(vec)[0]
            tag_str = str(tag)  # <-- fix: convert to native str
            reply = next((i["responses"][0] for i in intents["intents"] if i["tag"] == tag_str),
                         "❓ I didn’t get that. Ask about prices, indicators, or predictions.")

    save_log(session, msg_orig, reply)
    return jsonify({"reply": reply})

@app.route("/admin")
def admin():
    with open(CHAT_LOG, encoding="utf-8") as f:
        rows = list(csv.reader(f))
    html = "<h2>Chat Logs</h2><table border='1'><tr>" + "".join(f"<th>{c}</th>" for c in rows[0]) + "</tr>"
    for row in rows[1:]:
        html += "<tr>" + "".join(f"<td>{cell}</td>" for cell in row) + "</tr>"
    html += "</table>"
    return html

if __name__ == "__main__":
    app.run(port=5000, debug=True)
