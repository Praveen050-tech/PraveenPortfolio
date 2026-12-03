import json
import os
import re
import urllib.request
import urllib.error
from http.server import BaseHTTPRequestHandler

# Use Vercel's default Python handler format
class handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length)
        
        try:
            data = json.loads(body)
            name = data.get('name', '').strip()
            email = data.get('email', '').strip()
            message = data.get('message', '').strip()

            # Validation
            if not name or not email or not message:
                self._send_json(400, {'error': 'All fields are required'})
                return

            if not re.match(r'^[\w.-]+@[\w.-]+\.\w+$', email):
                self._send_json(400, {'error': 'Invalid email format'})
                return

            # In production, insert into Supabase here
            supabase_url = os.environ.get("VITE_SUPABASE_URL") or os.environ.get("NEXT_PUBLIC_SUPABASE_URL")
            supabase_key = os.environ.get("VITE_SUPABASE_ANON_KEY") or os.environ.get("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY")

            supabase_inserted = False
            if supabase_url and supabase_key:
                try:
                    url = f"{supabase_url.rstrip('/')}/rest/v1/contacts"
                    headers = {
                        'apikey': supabase_key,
                        'Authorization': f'Bearer {supabase_key}',
                        'Content-Type': 'application/json',
                        'Prefer': 'return=minimal'
                    }
                    payload = json.dumps({
                        'name': name,
                        'email': email,
                        'message': message
                    }).encode('utf-8')
                    
                    req = urllib.request.Request(url, data=payload, headers=headers, method='POST')
                    with urllib.request.urlopen(req, timeout=10) as response:
                        if response.status in (200, 201, 204):
                            supabase_inserted = True
                            print("Successfully inserted contact submission into Supabase via Vercel serverless function.")
                except Exception as e:
                    print(f"Warning: Failed to sync contact submission to Supabase: {e}")

            print(f"Contact form: {name} ({email}): {message}")

            self._send_json(200, {
                'success': True,
                'message': f'Thanks {name}! Your message has been received' + (' and saved securely.' if supabase_inserted else '.')
            })

        except json.JSONDecodeError:
            self._send_json(400, {'error': 'Invalid JSON'})
        except Exception as e:
            self._send_json(500, {'error': str(e)})

    def _send_json(self, status, data):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())
