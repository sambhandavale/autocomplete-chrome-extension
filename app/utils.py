import re
import nltk
from nltk.tokenize import sent_tokenize

nltk.download('punkt', quiet=True)
nltk.download('punkt_tab', quiet=True)

def clean_email_text_modern(text):
    if not text or not isinstance(text, str):
        return ""
    text = re.sub(r'https?://\S+|www\.\S+', '', text)
    text = re.sub(r'\S+@\S+', '', text)
    text = re.sub(r'[^a-zA-Z0-9\s.,!?\'’-]', '', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip().lower()

def smart_tokenize(text):
    return re.findall(r"\b\w+(?:'\w+)?[.,!?]?", text)
