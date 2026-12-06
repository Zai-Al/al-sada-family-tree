# Copyright (c) 2026 Zainab Alawi. All rights reserved.

from fastapi.testclient import TestClient


def test_health_is_public_and_ok(client: TestClient) -> None:
    response = client.get("/v1/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
