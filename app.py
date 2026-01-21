import sys
import os
from PyQt6.QtWidgets import QApplication, QMainWindow
from PyQt6.QtWebEngineWidgets import QWebEngineView
from PyQt6.QtCore import QUrl, Qt

from PyQt6.QtWebEngineCore import QWebEngineProfile, QWebEnginePage

from PyQt6.QtGui import QDesktopServices
import webbrowser

class CustomWebEnginePage(QWebEnginePage):
    def acceptNavigationRequest(self, url, _type, isMainFrame):
        # Open http/https links in system browser
        # Intercept ALL http/https requests to safety open in external browser
        # This prevents the app from navigating away from the local app
        if url.scheme() in ['http', 'https']:
            try:
                webbrowser.open(url.toString())
            except Exception as e:
                print(f"Error opening URL: {e}")
            return False
        return super().acceptNavigationRequest(url, _type, isMainFrame)

from PyQt6.QtCore import QUrl, Qt, QEvent

# ... (Previous imports)

class DraggableWindow(QMainWindow):
    def __init__(self, widget_mode=False):
        super().__init__()
        self.widget_mode = widget_mode
        self.dragPos = None
        self.resizeEdge = None
        
        # Window Setup
        title = "AI Conference Deadline Monitor v1.2"
        if self.widget_mode:
            title += " (Widget Mode)"
        self.setWindowTitle(title)
        
        if self.widget_mode:
            # Widget Mode Settings
            self.setWindowFlags(Qt.WindowType.FramelessWindowHint | Qt.WindowType.WindowStaysOnTopHint | Qt.WindowType.Tool)
            self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
            self.setGeometry(100, 100, 400, 600) # Smaller default size
        else:
            self.setGeometry(100, 100, 1200, 800)
        
        # Setup Persistent Profile for LocalStorage
        self.profile = QWebEngineProfile("deadline_monitor_profile", self)
        self.profile.setPersistentStoragePath(os.path.join(os.getcwd(), "browser_storage"))
        self.profile.setCachePath(os.path.join(os.getcwd(), "browser_storage"))
        
        # Setup Web View with Custom Page
        self.browser = QWebEngineView()
        self.page = CustomWebEnginePage(self.profile, self.browser)
        self.browser.setPage(self.page)
        
        # Load local HTML file
        current_dir = os.path.dirname(os.path.abspath(__file__))
        file_path = os.path.join(current_dir, 'ai_deadline_monitor', 'index.html')
        local_url = QUrl.fromLocalFile(file_path)
        self.browser.setUrl(local_url)
        
        if self.widget_mode:
            # Make the web view transparent too so the CSS rounded corners show
            self.browser.setStyleSheet("background: transparent;")
            self.browser.page().setBackgroundColor(Qt.GlobalColor.transparent)
            
            # Install Event Filter for Dragging
            self.browser.installEventFilter(self)
            # Important: Install on children too (the actual render widget)
            for child in self.browser.children():
                child.installEventFilter(self)
            
            # Inject widget class for CSS styling (rounded corners)
            self.browser.loadFinished.connect(self.apply_widget_style)
        
        self.setCentralWidget(self.browser)

    def apply_widget_style(self):
        if self.widget_mode:
            # Add class to body
            self.browser.page().runJavaScript("document.body.classList.add('widget-mode');")

    def eventFilter(self, source, event):
        if not self.widget_mode:
            return super().eventFilter(source, event)

        if event.type() == QEvent.Type.HoverMove or event.type() == QEvent.Type.MouseMove:
            # We need to handle cursor updates so user knows they can resize
            # Map event pos to window coords if source is child
            if source != self:
                # Map point to global then to local of self
                # Use QCursor.pos() for global since event.globalPos() might vary by qt version/event type
                # But event.globalPosition() is standard in PyQt6
                try:
                    global_pos = event.globalPosition().toPoint()
                except:
                    global_pos = self.cursor().pos()
                
                local_pos = self.mapFromGlobal(global_pos)
            else:
                local_pos = event.pos()

            # Determine Zone
            margin = 10
            rect = self.rect()
            edges = 0
            
            if local_pos.x() < margin: edges |= 1 # Left
            if local_pos.x() > rect.width() - margin: edges |= 2 # Right
            if local_pos.y() < margin: edges |= 4 # Top
            if local_pos.y() > rect.height() - margin: edges |= 8 # Bottom

            # Update Cursor if not dragging/resizing
            if not self.dragPos and not self.resizeEdge:
                if edges == 0:
                    self.setCursor(Qt.CursorShape.ArrowCursor)
                elif edges in (1, 2): # L or R
                    self.setCursor(Qt.CursorShape.SizeHorCursor)
                elif edges in (4, 8): # T or B
                    self.setCursor(Qt.CursorShape.SizeVerCursor)
                elif edges in (5, 10): # TL or BR
                    self.setCursor(Qt.CursorShape.FDiagCursor)
                elif edges in (6, 9): # TR or BL
                    self.setCursor(Qt.CursorShape.BDiagCursor)

        if event.type() == QEvent.Type.MouseButtonPress:
            if event.button() == Qt.MouseButton.LeftButton:
                try:
                     global_pos = event.globalPosition().toPoint()
                except:
                     global_pos = self.cursor().pos()
                local_pos = self.mapFromGlobal(global_pos)
                
                margin = 10
                rect = self.rect()
                self.resizeEdge = 0
                
                # Check Edges
                if local_pos.x() < margin: self.resizeEdge |= 1
                if local_pos.x() > rect.width() - margin: self.resizeEdge |= 2
                if local_pos.y() < margin: self.resizeEdge |= 4
                if local_pos.y() > rect.height() - margin: self.resizeEdge |= 8
                
                if self.resizeEdge != 0:
                    self.dragPos = global_pos # Start resize point
                    return True # Consume
                else:
                    # Normal Drag (Center)
                    self.dragPos = global_pos - self.frameGeometry().topLeft()
                    # Do not consume; let clickable elements work (unless we want to enforce drag-only areas)
        
        elif event.type() == QEvent.Type.MouseButtonRelease:
            self.dragPos = None
            self.resizeEdge = None
            self.setCursor(Qt.CursorShape.ArrowCursor)

        elif event.type() == QEvent.Type.MouseMove:
            if event.buttons() == Qt.MouseButton.LeftButton and self.dragPos:
                try:
                     global_pos = event.globalPosition().toPoint()
                except:
                     global_pos = self.cursor().pos()

                if self.resizeEdge:
                    # Resizing
                    diff = global_pos - self.dragPos
                    geo = self.geometry()
                    
                    # Update Geometry based on Edge
                    # 1=L, 2=R, 4=T, 8=B
                    if self.resizeEdge & 1: # Left
                        geo.setLeft(geo.left() + diff.x())
                    if self.resizeEdge & 2: # Right
                        geo.setRight(geo.right() + diff.x())
                    if self.resizeEdge & 4: # Top
                        geo.setTop(geo.top() + diff.y())
                    if self.resizeEdge & 8: # Bottom
                        geo.setBottom(geo.bottom() + diff.y())
                    
                    self.setGeometry(geo)
                    self.dragPos = global_pos # Update Ref
                    return True
                else:
                    # Moving
                    # dragPos here is actually the offset stored on press
                    self.move(global_pos - self.dragPos)
                    return True # Consume drag

        return super().eventFilter(source, event)

if __name__ == "__main__":
    import argparse
    parser = argparse.ArgumentParser()
    parser.add_argument("--widget", action="store_true", help="Run in widget mode (frameless, small)")
    args = parser.parse_args()

    app = QApplication(sys.argv)
    window = DraggableWindow(widget_mode=args.widget)
    window.show()
    sys.exit(app.exec())
