from collections import defaultdict, Counter
import pickle, os, math

class EmailNGramModel:
    def __init__(self, n=3, alpha=0.3):
        self.n = n
        self.alpha = alpha
        self.model = defaultdict(Counter)
        self.vocab = set()

    def prob(self, context, word):
        context = tuple(context)
        context_counts = self.model.get(context, {})
        context_total = sum(context_counts.values())
        vocab_size = len(self.vocab)
        word_count = context_counts.get(word, 0)
        return (word_count + self.alpha) / (context_total + self.alpha * vocab_size)

    def predict_next(self, context, top_k=3):
        context = tuple(context[-(self.n - 1):])
        counts = self.model.get(context, {})
        if not counts:
            return []
        vocab_size = len(self.vocab)
        total = sum(counts.values()) + vocab_size * self.alpha
        probs = {w: (c + self.alpha) / total for w, c in counts.items()}
        sorted_probs = sorted(probs.items(), key=lambda x: -x[1])[:top_k]
        return [(w, round(p, 5)) for w, p in sorted_probs]

    @staticmethod
    def load(filepath):
        with open(filepath, "rb") as f:
            data = pickle.load(f)
        model = EmailNGramModel(n=data["n"], alpha=data["alpha"])
        model.model = defaultdict(Counter, data["model"])
        model.vocab = set(data["vocab"])
        print(f"📂 Loaded model from {filepath} (n={model.n}, vocab={len(model.vocab)})")
        return model
