from app import app
import json

def test_metrics():
    client = app.test_client()
    response = client.get('/metrics')
    data = json.loads(response.data)
    assert 'cpu_usage' in data
    assert 'latency_ms' in data
    assert 'error_rate' in data
    assert 'request_counter' in data
    assert response.status_code == 200