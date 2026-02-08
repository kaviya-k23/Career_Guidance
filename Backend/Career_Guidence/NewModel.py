import pandas as pd
import re
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report
import joblib

# =========================
# 1. Load Dataset
# =========================
df = pd.read_csv("Dataset\AI-based Career Recommendation System.csv")

# =========================
# 2. Drop unnecessary columns
# =========================
df = df.drop(columns=["CandidateID", "Name"], errors="ignore")

# =========================
# 3. Handle missing values
# =========================
df.fillna("", inplace=True)

# =========================
# 4. Text Preprocessing
# =========================
def clean_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z ]', ' ', text)
    return text

df["Skills"] = df["Skills"].apply(clean_text)
df["Interests"] = df["Interests"].apply(clean_text)
df["Education"] = df["Education"].apply(clean_text)

# =========================
# 5. Combine all features
# =========================
df["combined_features"] = (
    df["Education"] + " " +
    df["Skills"] + " " +
    df["Interests"] + " " +
    df["Age"].astype(str)
)

X = df["combined_features"]
y = df["Recommended_Career"]

# =========================
# 6. Train-Test Split
# =========================
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# =========================
# 7. TF-IDF + Linear SVM Pipeline
# =========================
model = Pipeline([
    ("tfidf", TfidfVectorizer(
        stop_words="english",
        ngram_range=(1,2),
        max_features=5000
    )),
    ("svm", LinearSVC())
])

# =========================
# 8. Train Model
# =========================
model.fit(X_train, y_train)

# =========================
# 9. Evaluation
# =========================
y_pred = model.predict(X_test)

print("Accuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:\n")
print(classification_report(y_test, y_pred))

# =========================
# 10. Save Model
# =========================
joblib.dump(model, "career_recommendation_svm.pkl")
print("\nModel saved as career_recommendation_svm.pkl")
