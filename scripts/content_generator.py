#!/usr/bin/env python3
"""
Content Idea & Repurpose Generator
Uses your OpenAI or xAI API key to generate SEO content ideas or repurpose existing text.
Run: python content_generator.py
"""

import os
import json
import requests
from typing import Optional

def get_api_key() -> str:
    key = os.getenv("OPENAI_API_KEY") or os.getenv("XAI_API_KEY")
    if not key:
        key = input("Enter your OpenAI or xAI API key: ").strip()
    return key

def generate(prompt: str, key: str, model: str = "gpt-4o-mini", endpoint: Optional[str] = None) -> str:
    if not endpoint:
        endpoint = "https://api.x.ai/v1/chat/completions" if "xai" in key.lower() or model.startswith("grok") else "https://api.openai.com/v1/chat/completions"
    if model.startswith("grok") or "xai" in endpoint:
        model = "grok-beta"

    resp = requests.post(
        endpoint,
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        json={
            "model": model,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.8
        },
        timeout=60
    )
    resp.raise_for_status()
    return resp.json()["choices"][0]["message"]["content"]

def main():
    key = get_api_key()
    print("\n1. Generate content ideas for a niche")
    print("2. Repurpose a piece of text into multiple formats")
    choice = input("Choice (1 or 2): ").strip()

    if choice == "1":
        niche = input("Niche (e.g. 'home coffee brewing for beginners'): ")
        n = input("How many ideas? (default 10): ") or "10"
        prompt = f"Generate {n} high-potential blog post or YouTube video ideas for the niche: {niche}. For each, include a title, target keyword, and 1-sentence angle. Output as a numbered list."
        print("\n" + generate(prompt, key))
    elif choice == "2":
        text = input("Paste your source text (or path to file): ")
        if os.path.exists(text):
            with open(text) as f:
                text = f.read()
        formats = "LinkedIn post, Twitter/X thread (5 tweets), newsletter blurb, Instagram caption, short YouTube script"
        prompt = f"Repurpose the following text into these formats: {formats}. Keep the core message. Output clearly labeled sections.\n\nSource:\n{text[:8000]}"
        print("\n" + generate(prompt, key))
    else:
        print("Invalid choice")

if __name__ == "__main__":
    main()
