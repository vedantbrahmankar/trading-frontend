# # gemini_service.py

# import google.generativeai as genai

# # Configure Gemini API key
# genai.configure(api_key="AIzaSyBjNZbXnPyXIGYxjNpNKEYFEwpFGbS0dZ0")  # Replace with your own key

# # Load the Gemini 1.5 Pro model
# model = genai.GenerativeModel("gemini-1.5-pro")

# # Function to get AI response
# def get_gemini_response(prompt):
#     try:
#         response = model.generate_content(prompt)
#         return response.text
#     except Exception as e:
#         return f"[Gemini Error] {e}"
