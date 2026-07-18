.PHONY: serve build up down

serve:
	npm run dev

build:
	npm run build

up:
	docker compose build
	docker compose up -d

down:
	docker compose down
