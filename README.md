# Darija Translator System

# Project Description
This project implements an LLM-powered RESTful web service that translates English text into Moroccan Arabic Dialect (Darija) using the Gemini API. 

The system includes:
- A Java-based REST API deployed on WildFly
- Multiple client applications (PHP, Python, React Native)
- A Chrome extension using the side panel for quick translation

---

## Architecture Overview

The system follows a client-server architecture:

- Clients send HTTP requests to the REST API
- The REST API forwards requests to the Gemini LLM
- The translated result is returned to the clients

---

## Technologies Used

### Backend
- Java
- Jakarta RESTful Web Services (JAX-RS)
- WildFly Application Server
- Google Gemini API

### Clients
- PHP (cURL)
- Python (requests)
- React Native (mobile app)
- Chrome Extension (Manifest V3 + Side Panel API)


