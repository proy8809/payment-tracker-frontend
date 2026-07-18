.PHONY: up down

up:
	docker compose build
	docker compose up -d

down:
	docker compose down
