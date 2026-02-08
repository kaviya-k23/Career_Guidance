from flask import Flask, request, jsonify,session,send_file
from flask_cors import CORS
import mysql.connector
import nltk
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from collections import Counter
import string
import docx  # for reading .docx files
import fitz  # PyMuPDF, for reading .pdf files
import pandas as pd
import pickle


# -----------------------------
# Load trained model and feature info
# -----------------------------




# Ensure necessary NLTK packages are downloaded
nltk.download('punkt')
nltk.download('stopwords')
app = Flask(__name__)
app.secret_key = "1234567890"

# Allow credentials (cookies) from frontend
CORS(app, supports_credentials=True, origins=["http://localhost:5173"])
##############resume upload################
from docx import Document
from fpdf import FPDF

# Function to read text from .docx files
def read_docx(file_path):
    doc = docx.Document(file_path)
    text = '\n'.join([paragraph.text for paragraph in doc.paragraphs])
    return text


# Function to read text from .pdf files
def read_pdf(file_path):
    text = ""
    with fitz.open(file_path) as pdf:
        for page_num in range(pdf.page_count):
            page = pdf[page_num]
            text += page.get_text()
    return text


# Function to compute term frequency
def compute_term_frequency(text):
    # Tokenize the text into words
    words = word_tokenize(text)

    # Convert words to lowercase and remove punctuation and stopwords
    stop_words = set(stopwords.words('english'))
    words = [word.lower() for word in words if word.isalpha() and word.lower() not in stop_words]

    #print(words)

    # Calculate term frequency (TF)
    term_frequency = Counter(words)
    #top_terms = term_frequency.most_common(5)
    return term_frequency

def process_file(file_path, fname):
    # Determine file type and read accordingly
    if file_path.endswith('.docx'):
        text = read_docx(file_path)


    elif file_path.endswith('.pdf'):
        text = read_pdf(file_path)
        output_pdf = "./static/dupload/" + fname


    else:
        raise ValueError("Unsupported file format. Only .docx ,.txt and .pdf are supported.")
        # flash("Unsupported file format. Only .docx ,.txt and .pdf are supported.")
        # return render_template('UserFileUpload.html', uname=session['uname'])

    # Compute term frequency
    tf = compute_term_frequency(text)
    return tf

@app.route("/api/user/searchjob", methods=['POST'])
def searchjob():
    import random, os

    file = request.files['file']
    fnew = random.randint(1111, 9999)
    savename = str(fnew) + file.filename
    upload_path = "static/upload"
    os.makedirs(upload_path, exist_ok=True)
    file.save(os.path.join(upload_path, savename))

    filepath = os.path.join(upload_path, savename)

    tf = process_file(filepath, savename)

    conn = mysql.connector.connect(user='root', password='', host='localhost', database='4carrer_guidence_RF')
    cur = conn.cursor()
    cur.execute("TRUNCATE TABLE temptb")
    conn.commit()

    for word in tf:
        cur.execute("SELECT * FROM jobtb WHERE JobTitle LIKE %s", ('%' + word + '%',))
        data = cur.fetchone()
        if data:
            cur.execute("""
                INSERT INTO temptb 
                (jid,Companyname,JobTitle,Location,TotalVacancy,Website,Description)
                VALUES (%s,%s,%s,%s,%s,%s,%s)
            """, (data[0],data[1],data[2],data[3],data[4],data[5],data[6]))
            conn.commit()

    cur.execute("""
        SELECT DISTINCT jid,Companyname,JobTitle,Location,TotalVacancy,Website,Description 
        FROM temptb
    """)
    result = cur.fetchall()

    conn.close()

    return jsonify(status="success", data=result)


@app.route("/api/user/getResult", methods=["GET"])
def getResult():
    try:
        conn = mysql.connector.connect(
            user='root',
            password='',
            host='localhost',
            database='4carrer_guidence_RF'
        )
        cur = conn.cursor()

        cur.execute("""
            SELECT DISTINCT 
                jid,
                Companyname,
                JobTitle,
                Location,
                TotalVacancy,
                Website,
                Description
            FROM temptb
        """)

        data = cur.fetchall()

        conn.close()

        return jsonify(
            status="success",
            data=data
        )

    except Exception as e:
        return jsonify(
            status="error",
            message=str(e)
        ), 500
############resume upload code over###############
from flask import request, jsonify
import joblib
import re

# already app create pannirupa nu assume
# model load once (top of file)
model = joblib.load("career_recommendation_svm.pkl")

def clean_text(text):
    text = str(text).lower()
    text = re.sub(r'[^a-zA-Z ]', ' ', text)
    return text

@app.route('/api/user/predict', methods=['POST'])
def predict_api():

    # 1️⃣ Get JSON data
    data = request.get_json()

    # 2️⃣ Validate input (NEW fields)
    required_fields = ['Age', 'Education', 'Skills', 'Interests']
    for field in required_fields:
        if field not in data or data[field] == "":
            return jsonify(
                status="error",
                message=f"Missing field: {field}"
            ), 400

    # 3️⃣ Read & clean inputs
    age = str(data['Age'])
    education = clean_text(data['Education'])
    skills = clean_text(data['Skills'])
    interests = clean_text(data['Interests'])

    # 4️⃣ Combine EXACTLY like training
    combined_input = f"{education} {skills} {interests} {age}"

    # 5️⃣ Predict
    prediction = model.predict([combined_input])[0]

    # 6️⃣ Return response
    return jsonify(
        status="success",
        prediction=prediction
    ), 200



#######Chatgpt API CODE################
from flask import request, jsonify
import google.generativeai as genai
from gtts import gTTS
import os, re, traceback
from uuid import uuid4

@app.route("/api/chat/gpt", methods=["POST"])
def gpt_api():
    try:
        def is_tamil(text):
            return bool(re.search(r'[\u0B80-\u0BFF]', text))

        data = request.get_json()
        query = data.get("query", "").strip()

        if not query:
            return jsonify({"error": "Empty query"}), 400

        # 🔑 Gemini API
        genai.configure(api_key="AIzaSyAwoo79uAmlzkbxIDbHMeVilKt7cNoGP1w")

        # ✅ CORRECT MODEL
        model = genai.GenerativeModel("gemini-2.5-flash")

        response = model.generate_content(query)

        output_text = response.text.strip()

        lang = "ta" if is_tamil(output_text) else "en"

        audio_folder = "static/audio"
        os.makedirs(audio_folder, exist_ok=True)

        filename = f"bot_{uuid4().hex}.mp3"
        audio_path = os.path.join(audio_folder, filename)

        gTTS(text=output_text, lang=lang).save(audio_path)

        return jsonify({
            "text": output_text,
            "audio": f"http://127.0.0.1:5000/static/audio/{filename}"
        })

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


#####################################


@app.route("/")
def home():
     return "Flask API running"
    

@app.route("/api/home/NewUser", methods=["POST"])
def public_register():
    data = request.get_json()
    Name = data.get("Name")
    Gender = data.get("Gender")
    Mobile = data.get("Mobile")
    Email = data.get("Email")
    Address = data.get("Address")
    Username = data.get("Username")
    Password = data.get("Password")


    try:
        conn = mysql.connector.connect(user='root', password='', host='localhost', database='4carrer_guidence_RF')
        cursor = conn.cursor()
        cursor.execute("SELECT * from regtb where Username='" + Username + "' and Password='" + Password + "'")
        data = cursor.fetchone()
        if data is None:
            conn = mysql.connector.connect(user='root',password='',host='localhost', database='4carrer_guidence_RF')
            cursor = conn.cursor()
            cursor.execute(
            "INSERT INTO  regtb VALUES ('','"+Name+"','"+Gender+"','"+Mobile+"','"+Email+"','"+Address+"','"+Username+"','"+Password+"')")
            conn.commit()
            conn.close()
            return jsonify(status="success",message="User registered successfully")
        else:
             return jsonify( status="no", message="User registered successfully")  
           
            

    except Exception as e:
        return jsonify(
            status="error",
            message=str(e)
        ), 500



@app.route("/api/home/AdminLogin", methods=["POST"])
def adminlogin():

    data = request.get_json()
    uname = data.get("Username")
    password = data.get("Password")

   
    if uname == "admin" and password == "admin":

        conn = mysql.connector.connect(
            user='root',
            password='',
            host='localhost',
            database='4carrer_guidence_RF'
        )
        cur = conn.cursor(dictionary=True)
        cur.execute("SELECT * FROM regtb")
        data = cur.fetchall()

        return jsonify({
            "status": "success",
            "message": "Login successfully",
            "data": data
        })

    else:
        return jsonify({
            "status": "error",
            "message": "UserName Or Password Incorrect!"
        })
    

@app.route("/api/admin/adminhome", methods=["GET"])
def admin_home():
    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )

    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM regtb")
    data = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "data": data
    })



@app.route("/api/remove-user/<int:id>", methods=["DELETE"])
def remove_user(id):

    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )
    cur = conn.cursor()

    cur.execute("DELETE FROM regtb WHERE id = %s", (id,))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "User removed successfully"
    })
    
@app.route("/api/home/UserLogin", methods=["POST"])
def Userlogin():
    data = request.get_json()
    Username = data.get("Username")
    Password = data.get("Password")

    conn = mysql.connector.connect(
        user="root", password="", host="localhost", database="4carrer_guidence_RF"
    )
    cur = conn.cursor(dictionary=True)
    cur.execute(
        "SELECT * FROM regtb WHERE Username=%s AND password=%s",
        (Username, Password)
    )
    user = cur.fetchall()
    cur.close()
    conn.close()

    if user:
        session["Username"] = Username   # ✅ session set
        print("LOGIN SESSION:", session["Username"])

        return jsonify({
            "status": "success",
            "message": "Login successful"
            
        }), 200
    else:
         return jsonify({
            "status": "error",
            "message": "UserName Or Password Incorrect!"
        })
@app.route("/api/user/UserHome", methods=["GET"])
def UserHome():
    Username = session.get("Username")  # SAFE access
    print("PUBLICHOME SESSION:", Username)

    if not Username:
        return jsonify({
            "status": "error",
            "message": "Not logged in"
        }), 401

    conn = mysql.connector.connect(
        user="root",
        password="",
        host="localhost",
        database="4carrer_guidence_RF"
    )
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM regtb WHERE Username='"+Username+"'")
    data = cur.fetchall()
    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "data": data
    })

@app.route("/api/user/update-profile", methods=["PUT"])
def update_profile():
    data = request.json

    user_id = data.get("id")
    mobile = data.get("Mobile")
    email = data.get("Email")
    address = data.get("Address")

    conn = mysql.connector.connect(
        user="root",
        password="",
        host="localhost",
        database="4carrer_guidence_RF"
    )
    cur = conn.cursor()

    cur.execute("""
        UPDATE regtb
        SET Mobile=%s, Email=%s, Address=%s
        WHERE id=%s
    """, (mobile, email, address, user_id))

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Profile updated successfully"
    })

######################################################

@app.route("/api/admin/AddJob", methods=["POST"])
def AddJob():
    data = request.get_json()
    Companyname = data.get("Companyname")
    JobTitle = data.get("JobTitle")
    Location = data.get("Location")
    TotalVacancy = data.get("TotalVacancy")
    Website = data.get("Website")
    Description = data.get("Description")

    try:
        conn = mysql.connector.connect(user='root', password='', host='localhost', database='4carrer_guidence_RF')
        cursor = conn.cursor()
        cursor.execute(
            "INSERT INTO  jobtb VALUES ('','" + Companyname + "','" + JobTitle + "','" + Location + "','" + TotalVacancy + "','" + Website + "','" + Description + "')")
        conn.commit()
        conn.close()
        return jsonify(status="success", message="Job Added Successfully")
    except Exception as e:
        return jsonify(
            status="error",
            message=str(e)
        ), 500



@app.route("/api/admin/Viewjob", methods=["GET"])
def ViewJob():
    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )

    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM jobtb")
    data = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "data": data
    })

@app.route("/api/update-job/<int:id>", methods=["PUT"])
def update_job(id):
    data = request.json

    conn = mysql.connector.connect(
        user="root",
        password="",
        host="localhost",
        database="4carrer_guidence_RF"
    )
    cur = conn.cursor()

    cur.execute("""
        UPDATE jobtb
        SET Location=%s,
            TotalVacancy=%s,
            Website=%s,
            Description=%s
        WHERE id=%s
    """, (
        data["Location"],
        data["TotalVacancy"],
        data["Website"],
        data["Description"],
        id
    ))

    conn.commit()
    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Job updated"
    })


@app.route("/api/remove-juser/<int:id>", methods=["DELETE"])
def remove_juser(id):

    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )
    cur = conn.cursor()

    cur.execute("DELETE FROM jobtb WHERE id = %s", (id,))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Job removed successfully"
    })


######################################### ###################
@app.route("/api/home/NewCompany", methods=["POST"])
def NewCompany():
    data = request.get_json()
    Name = data.get("Name")
    reg = data.get("reg")
    Mobile = data.get("Mobile")
    Email = data.get("Email")
    Address = data.get("Address")
    Username = data.get("Username")
    Password = data.get("Password")

    try:
        conn = mysql.connector.connect(user='root', password='', host='localhost', database='4carrer_guidence_RF')
        cursor = conn.cursor()
        cursor.execute("SELECT * from cregtb where Username='" + Username + "' and Password='" + Password + "'")
        data = cursor.fetchone()
        if data is None:
            conn = mysql.connector.connect(user='root', password='', host='localhost', database='4carrer_guidence_RF')
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO  cregtb VALUES ('','" + Name + "','" + reg + "','" + Mobile + "','" + Email + "','" + Address + "','" + Username + "','" + Password + "','Waiting')")
            conn.commit()
            conn.close()
            return jsonify(status="success", message="Company registered successfully")
        else:
            return jsonify(status="no", message="Company registered successfully")



    except Exception as e:
        return jsonify(
            status="error",
            message=str(e)
        ), 500


@app.route("/api/home/CompanyLogin", methods=["POST"])
def CompanyLogin():
    data = request.get_json()
    Username = data.get("Username")
    Password = data.get("Password")

    conn = mysql.connector.connect(
        user="root", password="", host="localhost", database="4carrer_guidence_RF"
    )
    cur = conn.cursor(dictionary=True)
    cur.execute(
        "SELECT * FROM cregtb WHERE Username=%s AND password=%s and status='Accept'",
        (Username, Password)
    )
    user = cur.fetchall()
    cur.close()
    conn.close()

    if user:
        session["Username"] = Username  # ✅ session set
        print("LOGIN SESSION:", session["Username"])

        return jsonify({
            "status": "success",
            "message": "Login successful"

        }), 200
    else:
        return jsonify({
            "status": "error",
            "message": "UserName Or Password Incorrect!"
        })


@app.route("/api/user/CompanyHome", methods=["GET"])
def CompanyHome():
    Username = session.get("Username")  # SAFE access
    print("PUBLICHOME SESSION:", Username)

    if not Username:
        return jsonify({
            "status": "error",
            "message": "Not logged in"
        }), 401

    conn = mysql.connector.connect(
        user="root",
        password="",
        host="localhost",
        database="4carrer_guidence_RF"
    )
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM cregtb WHERE Username='"+Username+"'")
    data = cur.fetchall()
    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "data": data
    })


@app.route("/api/admin/ViewCompany", methods=["GET"])
def ViewCompany():
    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )

    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM cregtb where status='Waiting'")
    data = cur.fetchall()

    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT * FROM cregtb where status='Accept' or status='Reject'")
    data1 = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "data": data,
        "data1": data1,

    })



@app.route("/api/aremove-user/<int:id>", methods=["DELETE"])
def aremove_user(id):

    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )
    cur = conn.cursor()

    cur.execute("Update  cregtb set status='Accept' WHERE id = %s", (id,))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Company Accept successfully"
    })

@app.route("/api/rremove-user/<int:id>", methods=["DELETE"])
def rremove_user(id):

    conn = mysql.connector.connect(
        user='root',
        password='',
        host='localhost',
        database='4carrer_guidence_RF'
    )
    cur = conn.cursor()

    cur.execute("Update  cregtb set status='Reject' WHERE id = %s", (id,))
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "status": "success",
        "message": "Company Rejected successfully"
    })




if __name__ == "__main__":
    app.run(debug=True)