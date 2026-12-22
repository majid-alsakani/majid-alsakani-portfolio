# Majid AI V7

[العربية](https://majid-alsakani.github.io/majid-alsakani-portfolio/ar/#ask) · [English](https://majid-alsakani.github.io/majid-alsakani-portfolio/#ask)

يعمل الوضع السريع فور فتح المساعد. جرّب «احك لي عن جوبيا» ثم «وش تقنياته؟» ثم «قارن بين جوبيا وأومني». اختر «السريع · تفعيل AI» ثم «تنزيل وتشغيل النموذج» لإضافة البحث الدلالي وتوليد النصوص على جهازك. راجع مصدر الإجابة عند الاعتماد عليها.

## Running the site

Serve the docs directory at /majid-alsakani-portfolio/ over HTTPS or localhost. Open #ask on either homepage. For a local preview from the repository root on Linux or macOS, run

```sh
preview=$(mktemp -d)
ln -s "$PWD/docs" "$preview/majid-alsakani-portfolio"
python3 -m http.server 8080 --bind 127.0.0.1 --directory "$preview"
```

Open http://127.0.0.1:8080/majid-alsakani-portfolio/ar/#ask and switch languages by leaving out ar/.

## What runs on the device

* Quick mode fits a local intent classifier using the examples in docs/assets/portfolio/ask.js. Project names, curated facts and follow-up rules live in v7.js. It works without a model download after the page loads.
* Quick → Enable AI → Download and start model loads an optional worker with [Transformers.js](https://github.com/huggingface/transformers.js), [multilingual MiniLM](https://huggingface.co/Xenova/paraphrase-multilingual-MiniLM-L12-v2) and [Qwen3 0.6B](https://huggingface.co/onnx-community/Qwen3-0.6B-ONNX). Versions are pinned in majid-worker.js. Follow those links for the upstream licenses and model cards. The ZIP contains the loader and site, with weights fetched only on request.
* Allow about 800 MB per uncached download and prefer a computer with at least 8 GB RAM. Browser cache limits may require downloading again. Compute time varies by device. No hosted inference API, paid subscription or server secret is required. Standard connection, hosting and device limits apply.
* The worker embeds local documents and uses cosine similarity when a question has no direct source. Known requests use the selected portfolio answer as context. Generated text is checked for language, overlap, numbers and unwanted links before display. These checks cannot guarantee accuracy. Use the source links to verify claims. Failed initialization leaves Quick available.
* Text inference runs locally. The browser contacts GitHub for public repository metadata on opening the assistant when the cache is missing or older than six hours. This request carries no chat text. External model downloads contact Hugging Face and jsDelivr. Voice dictation is opt-in and may send audio to a browser provider. Speech support depends on the browser and installed voices.
* Saved chat history is off by default. Enabling it stores up to ten conversations with twenty turns each in browser local storage on this origin. Avoid saving on shared devices. Turning it off clears saved chats. Source answers are rebuilt when history is reopened.

## Maintenance and checks

Keep stories-ar.js and stories-en.js in the same order with the same IDs. Review the project README files and edit records, articles, matching rules and project counts in v7.js when facts change. GitHub refresh updates repository metadata only. It does not retrain a model, fetch private data or rewrite the reviewed passages.

Run `node tests/assistant.cjs` to check the intent classifier. With Playwright and Chromium installed, run `node tests/portfolio-quality.cjs` for browser checks. The routine suite avoids downloading the models. To test optional inference, enable it manually and wait for Ready. Ask about Joobea in both languages, verify the source links and test stopping the worker. Check that Quick still works with model hosts blocked.
