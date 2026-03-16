.PHONY: run build tidy vet

run:
	go run ./cmd/main.go

build:
	go build -o bin/server ./cmd/main.go

tidy:
	go mod tidy

vet:
	go vet ./...
