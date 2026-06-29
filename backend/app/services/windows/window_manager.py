import pygetwindow as gw


class WindowManager:

    def find_window(
        self,
        title: str,
    ):

        title = title.lower()

        for window in gw.getAllWindows():

            if not window.title:

                continue

            if title in window.title.lower():

                return window

        return None

    def activate(
        self,
        title: str,
    ):

        window = self.find_window(title)

        if not window:

            return False

        window.activate()

        return True

    def minimize(
        self,
        title: str,
    ):

        window = self.find_window(title)

        if not window:

            return False

        window.minimize()

        return True

    def maximize(
        self,
        title: str,
    ):

        window = self.find_window(title)

        if not window:

            return False

        window.maximize()

        return True

    def restore(
        self,
        title: str,
    ):

        window = self.find_window(title)

        if not window:

            return False

        window.restore()

        return True

    def close(
        self,
        title: str,
    ):

        window = self.find_window(title)

        if not window:

            return False

        window.close()

        return True


window_manager = WindowManager()