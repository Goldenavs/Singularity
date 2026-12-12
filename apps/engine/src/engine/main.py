from fastapi import FastAPI

from engine.settings import settings


def create_app() -> FastAPI:
    app = FastAPI(
        title="Singularity Engine",
        version="0.1.0",
    )

    @app.get("/health")
    def health() -> dict[str, str]:
        return {
            "status": "ok",
            "service": "singularity-engine",
            "env": settings.app_env,
        }

    return app


app = create_app()
