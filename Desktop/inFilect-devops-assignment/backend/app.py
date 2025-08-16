from flask import Flask, jsonify
import random
import logging

app = Flask(__name__)
request_counter = 0

logging.basicConfig(level=logging.INFO, filename='/app/app.log', format='%(asctime)s - %(levelname)s - %(message)s')

@app.route('/metrics')
def metrics():
    global request_counter
    request_counter += 1
    metrics_data = {
        'cpu_usage': random.uniform(0, 100),
        'latency_ms': random.uniform(50, 200),
        'error_rate': random.uniform(0, 5),
        'request_counter': request_counter
    }
    logging.info(f"Metrics requested: {metrics_data}")
    return jsonify(metrics_data)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)