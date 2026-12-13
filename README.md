# node_server

## install nodejs
```powershell
# windows
# fnm 다운로드 및 설치:
winget install Schniz.fnm

# Node.js 다운로드 및 설치:
fnm install 26

# Verify the Node.js version:
node -v # Should print "v26.15.0".

# npm 버전을 확인:
npm -v # 11.21.3가 출력되어야 합니다.
```

```bash
# mac/linux
# fnm 다운로드 및 설치:
curl -o- https://fnm.vercel.app/install | bash

# Node.js 다운로드 및 설치:
fnm install 26

# Verify the Node.js version:
node -v # Should print "v26.15.0".

# npm 버전을 확인:
npm -v # 11.21.3가 출력되어야 합니다.
```

## 의존성 패키지 설치
```
npm install
```

## 실행

1. .env 파일 생성
2. `MONGODB_URI`, `JWT_SECRET` 설정

```
node app
```
