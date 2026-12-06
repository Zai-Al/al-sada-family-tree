# Copyright (c) 2026 Zainab Alawi. All rights reserved.

from fastapi.testclient import TestClient

from tests.conftest import FakeSession


def test_health_ok_when_database_answers(client: TestClient) -> None:
    response = client.get("/v1/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["environment"] == "local"
    assert body["version"]
    assert response.headers["cache-control"] == "no-store"


def test_health_503_when_database_is_down(client: TestClient, fake_session: FakeSession) -> None:
    fake_session.fail = True
    response = client.get("/v1/health")
    assert response.status_code == 503
    assert response.json()["status"] == "degraded"


def test_health_503_when_connection_fails(client: TestClient, fake_session: FakeSession) -> None:
    fake_session.fail_on_connect = True
    response = client.get("/v1/health")
    assert response.status_code == 503
    assert response.json()["status"] == "degraded"


def test_health_reveals_no_internal_details(client: TestClient, fake_session: FakeSession) -> None:
    fake_session.fail = True
    body = client.get("/v1/health").json()
    assert set(body) == {"status", "version", "environment"}
