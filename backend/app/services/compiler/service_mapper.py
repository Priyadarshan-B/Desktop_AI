class ServiceMapper:

    SERVICES = {

        "application": "application",

        "browser": "browser",

        "window": "window",

        "process": "process",

        "clipboard": "clipboard",

        "vision": "vision",

        "ocr": "ocr",

        "system": "system",

        "file": "file",

        "terminal": "terminal",

    }

    def resolve(

        self,

        service,

    ):

        if not service:

            return None

        return self.SERVICES.get(

            service.lower()

        )


service_mapper = ServiceMapper()