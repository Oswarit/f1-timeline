from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
class Preview(SimpleHTTPRequestHandler):
    def translate_path(self,path):
        return super().translate_path(urlsplit(path).path.removeprefix('/f1-timeline'))
if __name__=='__main__':
    print('http://127.0.0.1:8098/f1-timeline/news/')
    ThreadingHTTPServer(('127.0.0.1',8098),partial(Preview,directory=str(Path(__file__).parent/'site'))).serve_forever()
