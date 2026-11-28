import os
import mimetypes

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
}

def app(environ, start_response):
    raw_path = environ.get('PATH_INFO', '/').lstrip('/')
    if not raw_path or raw_path == '/':
        raw_path = 'index.html'

    file_path = os.path.join(BASE_DIR, raw_path)

    # Security check against directory traversal
    if not os.path.abspath(file_path).startswith(BASE_DIR):
        start_response('403 Forbidden', [('Content-Type', 'text/plain; charset=utf-8')])
        return [b'403 Forbidden']

    if os.path.isfile(file_path):
        ext = os.path.splitext(file_path)[1].lower()
        content_type = MIME_TYPES.get(ext, mimetypes.guess_type(file_path)[0] or 'application/octet-stream')
        with open(file_path, 'rb') as f:
            content = f.read()
        start_response('200 OK', [
            ('Content-Type', content_type),
            ('Content-Length', str(len(content))),
            ('Content-Security-Policy', "default-src 'self' https://cdnjs.cloudflare.com https://fonts.googleapis.com https://fonts.gstatic.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com;"),
            ('X-Content-Type-Options', 'nosniff'),
            ('X-Frame-Options', 'DENY'),
            ('X-XSS-Protection', '1; mode=block'),
            ('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
        ])
        return [content]

    start_response('404 Not Found', [('Content-Type', 'text/plain; charset=utf-8')])
    return [b'404 Not Found']

# Standard WSGI aliases for gunicorn (e.g. gunicorn -w 4 app:app)
application = app

if __name__ == '__main__':
    from wsgiref.simple_server import make_server
    port = int(os.environ.get('PORT', 8000))
    print(f"Serving HTTP on port {port} (http://localhost:{port})...")
    with make_server('', port, app) as httpd:
        httpd.serve_forever()

