#!/bin/bash
# Start the widget in background (detached from terminal)
nohup ./venv/bin/python app.py --widget > monitor.log 2>&1 &
echo "Widget started in background! You can close this terminal."
