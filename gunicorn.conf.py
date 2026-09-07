import os

# Automatically read Render/Cloud PORT or default to 8000
port = os.environ.get("PORT", "8000")
bind = f"0.0.0.0:{port}"

# 4 workers as requested
workers = int(os.environ.get("WEB_CONCURRENCY", 4))

# Thread count per worker
threads = 2

# Logging
accesslog = "-"
errorlog = "-"
loglevel = "info"

