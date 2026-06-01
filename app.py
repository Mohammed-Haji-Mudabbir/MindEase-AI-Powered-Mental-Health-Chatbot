import nltk
import json
import pickle
import numpy as np
import random

from nltk.stem import WordNetLemmatizer
from keras.models import load_model
from flask import Flask, render_template, request

# Ensure required NLTK data is available
nltk.download('punkt')
nltk.download('wordnet')

# Initialize lemmatizer and load trained model/data
lemmatizer = WordNetLemmatizer()
model = load_model('model.h5')
intents = json.load(open('intents.json'))
words = pickle.load(open('texts.pkl', 'rb'))
classes = pickle.load(open('labels.pkl', 'rb'))

# Clean and tokenize user input
def clean_up_sentence(sentence):
    sentence_words = nltk.word_tokenize(sentence)
    sentence_words = [lemmatizer.lemmatize(word.lower()) for word in sentence_words]
    return sentence_words

# Convert sentence into bag-of-words format
def bow(sentence, words):
    sentence_words = clean_up_sentence(sentence)
    bag = [1 if w in sentence_words else 0 for w in words]
    return np.array(bag)

# Predict intent
def predict_class(sentence):
    input_data = bow(sentence, words)
    prediction = model.predict(np.array([input_data]))[0]
    threshold = 0.25
    results = [[i, p] for i, p in enumerate(prediction) if p > threshold]
    results.sort(key=lambda x: x[1], reverse=True)
    return [{"intent": classes[r[0]], "probability": str(r[1])} for r in results]

# Choose a response based on predicted intent
def get_response(ints, intents_json):
    if ints:
        tag = ints[0]['intent']
        for intent in intents_json['intents']:
            if intent['tag'] == tag:
                return random.choice(intent['responses'])
    return "I'm sorry, I didn't understand that. Could you rephrase?"

# Core logic to handle input
def chatbot_response(msg):
    ints = predict_class(msg)
    return get_response(ints, intents)

# Flask app
app = Flask(__name__)
app.static_folder = 'static'

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/get")
def get_response_route():
    user_input = request.args.get('msg')
    response = chatbot_response(user_input)
    return str(response)

if __name__ == "__main__":
    app.run(debug=True)
