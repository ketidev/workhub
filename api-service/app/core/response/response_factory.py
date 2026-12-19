from app.models.enums.response_messages import ResponseMessage


class ResponseFactory:

    @classmethod
    def create(cls, message: ResponseMessage, controller_module: str) -> str:
        controller_name = controller_module.split(".")[-1]
        resource = controller_name.removesuffix("_controller").capitalize()

        return message.value.format(resource=resource)