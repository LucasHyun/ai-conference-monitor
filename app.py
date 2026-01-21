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

class DeadlineMonitor(QMainWindow):
    def __init__(self):
        super().__init__()
        
        # Window Setup
        self.setWindowTitle("AI Conference Deadline Monitor v1.1")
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
        # Calculate absolute path to ensure it works from anywhere
        current_dir = os.path.dirname(os.path.abspath(__file__))
        file_path = os.path.join(current_dir, 'ai_deadline_monitor', 'index.html')
        
        # Convert to file URL
        local_url = QUrl.fromLocalFile(file_path)
        self.browser.setUrl(local_url)
        
        # Set as central widget
        self.setCentralWidget(self.browser)

        # Optional: styling to make it look cleaner (remove standard OS frame if desired, 
        # but standard is safer for moving around monitors)
        # self.setWindowFlags(Qt.WindowType.FramelessWindowHint) 
        # self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)

if __name__ == "__main__":
    app = QApplication(sys.argv)
    window = DeadlineMonitor()
    window.show()
    sys.exit(app.exec())
