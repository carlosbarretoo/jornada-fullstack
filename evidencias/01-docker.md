# Evidência 01 — Docker

- Data: 15/12/2026
- Ambiente: Ubuntu 24.04 no WSL + Docker Desktop
- Objetivo: empacotar a aplicação em uma imagem Docker e rodá-la em um container

## Problema encontrado no build

**Comando:** `docker build -t jornada-fullstack:v1 .`

```text
ERROR: failed to build: failed to solve: error getting credentials - err: exit status 1, out: ``
<3>WSL (6084 - ) ERROR: UtilAcceptVsock:273: accept4 failed 110
```

- Hipótese: a ponte entre o WSL e o Windows travou.
- Correção: executar `wsl --shutdown` no PowerShell e reiniciar o Docker Desktop.
- Reteste: build concluído com sucesso.

## Build da imagem

**Comando:** `docker build -t jornada-fullstack:v1 .`

Saída de uma nova execução do build, feita após o primeiro build bem-sucedido. Por isso as etapas aparecem como `CACHED`.

```text
[+] Building -0.2s (15/15) FINISHED                                    docker:default
 => [internal] load build definition from Dockerfile                             0.1s
 => [internal] load metadata for docker.io/library/node:22-alpine                3.8s
 => [internal] load metadata for docker.io/library/nginx:1.27-alpine             0.0s
 => [internal] load .dockerignore                                                0.0s
 => [build 1/7] FROM docker.io/library/node:22-alpine@sha256:2dcba0c1...         0.2s
 => [stage-1 1/2] FROM docker.io/library/nginx:1.27-alpine@sha256:65645c7b...    0.2s
 => [internal] load build context                                                0.0s
 => CACHED [build 2/7] WORKDIR /app                                              0.0s
 => CACHED [build 3/7] COPY package.json package-lock.json ./                    0.0s
 => CACHED [build 4/7] RUN npm ci                                                0.0s
 => CACHED [build 5/7] COPY src/ ./src/                                          0.0s
 => CACHED [build 6/7] COPY scripts/ ./scripts/                                  0.0s
 => CACHED [build 7/7] RUN npm run build                                         0.0s
 => CACHED [stage-1 2/2] COPY --from=build /app/dist/ /usr/share/nginx/html/     0.0s
 => exporting to image                                                           0.9s
 => => naming to docker.io/library/jornada-fullstack:v1                          0.0s
 => => unpacking to docker.io/library/jornada-fullstack:v1                       0.0s
```

Os dois estágios aparecem na saída: `build` (Node.js, 7 etapas) e `stage-1` (Nginx, 2 etapas). Só o conteúdo de `/app/dist/` passa do primeiro para o segundo.

**Comando:** `docker images`

```text
IMAGE                    ID             DISK USAGE   CONTENT SIZE   EXTRA
jornada-fullstack:v1     8d0715376e5e       73.6MB           21MB    U
```

## Container em execução

**Comando:** `docker run -d --name jornada-web -p 127.0.0.1:18081:80 jornada-fullstack:v1`

**Comando:** `docker ps`

```text
CONTAINER ID   IMAGE                  COMMAND                  CREATED          STATUS          PORTS                     NAMES
e831d73d7c10   jornada-fullstack:v1   "/docker-entrypoint.…"   15 minutes ago   Up 13 minutes   127.0.0.1:18081->80/tcp   jornada-web
```

**Comando:** `curl -I http://localhost:18081`

```text
HTTP/1.1 200 OK
Server: nginx/1.27.5
Date: Wed, 16 Dec 2026 00:21:26 GMT
Content-Type: text/html
Content-Length: 2572
Last-Modified: Wed, 16 Dec 2026 00:03:57 GMT
Connection: keep-alive
ETag: "6b21d56d-a0c"
Accept-Ranges: bytes
```

## Verificação no navegador

- Módulos exibidos: 11
- Carga horária total: 372h
- Busca por "React": 2 módulos (40h e 32h)

![Página servida pelo container em localhost:18081](01-pagina.png)

## Ciclo de vida

**Comando:** `docker stop jornada-web`

```text
jornada-web
```

**Comando:** `docker ps -a --filter name=jornada-web`

```text
CONTAINER ID   IMAGE                  COMMAND                  CREATED          STATUS                     PORTS     NAMES
e831d73d7c10   jornada-fullstack:v1   "/docker-entrypoint.…"   23 minutes ago   Exited (0) 2 seconds ago             jornada-web
```

O container parado continua existindo (status `Exited`), por isso pode ser iniciado novamente.

**Comando:** `docker start jornada-web`

```text
jornada-web
```

**Comando:** `curl -I http://localhost:18081` (após o start)

```text
HTTP/1.1 200 OK
Server: nginx/1.27.5
Date: Wed, 16 Dec 2026 00:29:30 GMT
Content-Type: text/html
Content-Length: 2572
Last-Modified: Wed, 16 Dec 2026 00:03:57 GMT
Connection: keep-alive
ETag: "6b21d56d-a0c"
Accept-Ranges: bytes
```

## Minhas explicações

- Por que usar Node e Nginx em estágios diferentes: usamos Node.js no estágio de build para instalar dependências e gerar os arquivos finais da aplicação. No estágio seguinte, o Nginx serve esses arquivos estáticos por HTTP, sem incluir no resultado final as ferramentas e dependências usadas apenas durante a compilação.
- Diferença entre imagem e container: a imagem é o pacote imutável com as instruções e arquivos necessários para criar a aplicação; o container é uma instância executável dessa imagem, com seu próprio estado durante a execução.
