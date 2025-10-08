# import json, pickle, os
# from sklearn.feature_extraction.text import CountVectorizer
# from sklearn.naive_bayes import MultinomialNB

# # Load intents
# with open("intents.json") as f:
#     data = json.load(f)

# corpus, labels = [], []
# for intent in data["intents"]:
#     for pattern in intent["patterns"]:
#         corpus.append(pattern)
#         labels.append(intent["tag"])

# # Train model
# vectorizer = CountVectorizer()
# X = vectorizer.fit_transform(corpus)
# model = MultinomialNB()
# model.fit(X, labels)

# # Save
# os.makedirs("trained_model", exist_ok=True)
# pickle.dump(model, open("trained_model/model.pkl", "wb"))
# pickle.dump(vectorizer, open("trained_model/vectorizer.pkl", "wb"))
# pickle.dump(data, open("trained_model/intents.pkl", "wb"))

# print("✅ Training complete: model, vectorizer, intents saved.")
import json, pickle, os
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

# Load expanded intents
with open("intents.json") as f:
    data = json.load(f)

corpus, labels = [], []
for intent in data["intents"]:
    for pattern in intent["patterns"]:
        corpus.append(pattern.lower())
        labels.append(intent["tag"])

# Train model with improved NLP patterns
vectorizer = CountVectorizer()
X = vectorizer.fit_transform(corpus)
model = MultinomialNB()
model.fit(X, labels)

# Save the trained assets
os.makedirs("trained_model", exist_ok=True)
pickle.dump(model, open("trained_model/model.pkl", "wb"))
pickle.dump(vectorizer, open("trained_model/vectorizer.pkl", "wb"))
pickle.dump(data, open("trained_model/intents.pkl", "wb"))

print("✅ Model training complete: Saved updated model, vectorizer, and intents.")
