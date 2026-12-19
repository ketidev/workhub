
from fastapi import FastAPI, APIRouter


def register_router(
    app: FastAPI,
    router: APIRouter,
    controller_name: str
) -> None:

    resource_name = controller_name.removesuffix("_controller")

    prefix = f"/api/{resource_name}s"

    app.include_router(
        router,
        prefix=prefix
    )
