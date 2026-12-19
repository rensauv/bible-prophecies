from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
from threading import Timer
import sys
import webbrowser

root = Path(__file__).resolve().parent / "hosting"
url = "http://127.0.0.1:8772/bible-app/index.html"
class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".js":"text/javascript"}
if __name__=="__main__":
    with ThreadingHTTPServer(("127.0.0.1",8772),partial(Handler,directory=str(root))) as server:
        print(url,flush=True)
        if "--no-browser" not in sys.argv:
            Timer(.3,webbrowser.open,args=(url,)).start()
        try: server.serve_forever()
        except KeyboardInterrupt: pass
