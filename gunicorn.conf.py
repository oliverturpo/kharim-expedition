# Gunicorn configuration file

# Binding
bind = "127.0.0.1:8000"

# Workers
workers = 3
worker_class = "sync"
worker_connections = 1000
timeout = 30
keepalive = 2

# Logging
accesslog = "/var/log/gunicorn/access.log"
errorlog = "/var/log/gunicorn/error.log"
loglevel = "info"

# Process naming
proc_name = "kharim_expedition"

# Server mechanics
daemon = False
pidfile = "/tmp/gunicorn.pid"
user = None
group = None
tmp_upload_dir = None

# SSL (if needed, uncomment)
# keyfile = "/path/to/keyfile"
# certfile = "/path/to/certfile"
