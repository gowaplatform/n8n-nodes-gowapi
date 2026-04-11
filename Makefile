.PHONY: clean build link start dev

build:
	npm run lint && npm run build

link:
	npm link

start:
	cd ~/.n8n/custom && npm link @gowaplatform/n8n-nodes-gowapi && n8n start

start-dev:
	cd ~/.n8n/custom && npm link @gowaplatform/n8n-nodes-gowapi && N8N_GOWAPI_MODE=dev n8n start

tests:
	npm run test

dev:
	make clean
	make tests
	make build
	make link
	make start

clean:
	rm -rf ./dist

up-swagger:
	wget -qO- https://waha.devlike.pro/swagger/openapi.json | jq '.' > ./nodes/GoWAPI/v202502/openapi.json
