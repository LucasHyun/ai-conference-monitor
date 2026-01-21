#!/bin/bash
cd "$(dirname "$0")"
# Run updater first (silently or with output)
echo "Updating conference data..."
./venv/bin/python update_deadlines.py
source venv/bin/activate

# Launch in background using nohup
# This allows the app to stay open even if you close the terminal
echo "Starting Deadline Monitor in background..."
nohup python app.py > monitor.log 2>&1 &

echo "Success! The app is running."
echo "You can safely close this terminal window now."
echo "Logs are being saved to: $(pwd)/monitor.log"

# To run in Widget Mode:
# ./venv/bin/python app.py --widget
