#!/bin/bash
cd "$(dirname "$0")"
# Run updater first (silently or with output)
echo "Updating conference data..."
./venv/bin/python update_deadlines.py
source venv/bin/activate
python app.py
