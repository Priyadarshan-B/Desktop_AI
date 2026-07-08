import time

import pyautogui


pyautogui.FAILSAFE = True


class AutomationManager:

    def move(

        self,

        x,

        y,

        duration=0.2,

    ):

        pyautogui.moveTo(

            x,

            y,

            duration,

        )

    def click(

        self,

        x=None,

        y=None,

    ):

        pyautogui.click(

            x,

            y,

        )

    def double_click(

        self,

        x=None,

        y=None,

    ):

        pyautogui.doubleClick(

            x,

            y,

        )

    def right_click(

        self,

        x=None,

        y=None,

    ):

        pyautogui.rightClick(

            x,

            y,

        )

    def type(

        self,

        text,

    ):

        pyautogui.write(

            text,

            interval=0.02,

        )

    def press(

        self,

        key,

    ):

        pyautogui.press(key)

    def hotkey(

        self,

        *keys,

    ):

        pyautogui.hotkey(*keys)

    def wait(

        self,

        seconds,

    ):

        time.sleep(seconds)


automation_manager = AutomationManager()