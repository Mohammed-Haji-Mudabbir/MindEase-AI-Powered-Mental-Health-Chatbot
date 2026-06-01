# 🧠 MindEase: AI-Powered Mental Health Chatbot

MindEase is an AI-powered Mental Health Chatbot developed using Natural Language Processing (NLP), Machine Learning, and Flask. The chatbot is designed to engage users in basic mental health-related conversations by identifying user intent and generating appropriate responses.

This project was developed as a **Second-Year Engineering Project** to demonstrate the practical application of Artificial Intelligence, Machine Learning, Natural Language Processing, and Web Development using Python.

---

## 🎯 Project Objectives

* Provide basic mental health support through conversational AI.
* Understand and implement Natural Language Processing concepts.
* Train a neural network model for intent classification.
* Develop an interactive web-based chatbot interface.
* Explore the integration of Machine Learning with Flask web applications.

---

## 🚀 Features

* NLP-powered intent recognition using NLTK
* Custom-trained neural network using TensorFlow and Keras
* Interactive chatbot interface with Flask
* Real-time response generation
* Lightweight and modular architecture
* Easy local deployment
* Pre-trained model included
* User-friendly web interface

---

## 🛠️ Technologies Used

### Programming Language

* Python

### Machine Learning & NLP

* TensorFlow
* Keras
* NLTK
* NumPy

### Web Development

* Flask
* HTML
* CSS
* JavaScript

---

## 🧠 Machine Learning Workflow

### 1. Data Preparation

The chatbot uses a custom intent dataset stored in:

* intents.json

The dataset contains:

* User patterns
* Intent tags
* Corresponding chatbot responses

### 2. Text Processing

The following NLP techniques are applied:

* Tokenization
* Stemming
* Bag-of-Words Vectorization
* Intent Classification

### 3. Model Training

A Neural Network is trained using TensorFlow/Keras to classify user input into predefined intent categories.

Training script:

```bash
python training.py
```

### 4. Prediction

The trained model predicts the user's intent and selects an appropriate response from the dataset.

---

## 📂 Project Structure

```text
MindEase_Chatbot/
│
├── static/
│   ├── img/
│   ├── js/
│   └── styles/
│
├── templates/
│   └── index.html
│
├── app.py
├── training.py
├── intents.json
├── model.h5
├── texts.pkl
├── labels.pkl
├── requirements.txt
├── README.md
└── .gitignore
```

---

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Mohammed-Haji-Mudabbir/MindEase_Chatbot.git
cd MindEase_Chatbot
```

### 2. Create a Virtual Environment

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

Linux/Mac:

```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Train the Model (Optional)

```bash
python training.py
```

### 5. Run the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

---

## 📦 Dependencies

Core libraries used:

* Flask
* TensorFlow
* Keras
* NLTK
* NumPy

Install all dependencies using:

```bash
pip install -r requirements.txt
```

---

## 🔮 Future Enhancements

* Sentiment Analysis Integration
* Voice-Based Interaction
* Multilingual Support
* Cloud Deployment
* User Authentication
* Chat History Storage
* GPT-Based Conversational Intelligence
* Mental Wellness Resource Recommendations

---

## 🎓 Academic Information

**Project Title:** MindEase – AI-Powered Mental Health Chatbot

**Project Type:** Second-Year Engineering Project

**Domain:** Artificial Intelligence, Machine Learning, and Natural Language Processing

**Framework:** Flask

**Programming Language:** Python

---

## 👨‍💻 Author

**Mohammed Haji Mudabbir**

Engineering Student

GitHub: https://github.com/Mohammed-Haji-Mudabbir

---

## ⚠️ Disclaimer

MindEase is an educational and demonstration project developed for academic purposes.

This chatbot is not a substitute for professional medical advice, diagnosis, treatment, or mental health services. Users experiencing mental health concerns should seek assistance from qualified healthcare professionals.

---

## 📜 License

This project is intended for educational, academic, and learning purposes.
