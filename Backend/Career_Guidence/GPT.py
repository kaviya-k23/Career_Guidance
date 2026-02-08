#pip install openai

from openai import OpenAI
import os




client = OpenAI(
  api_key = os.getenv("OPENAI_API_KEY")
)

response = client.responses.create(
  model="gpt-5-nano",
  input="What is python",
  store=True,
)

print(response.output_text);
