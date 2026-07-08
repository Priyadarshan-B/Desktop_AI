from pycaw.pycaw import AudioUtilities


class VolumeManager:

    def _endpoint(self):

        devices = AudioUtilities.GetAllDevices()

        for device in devices:

            try:

                if device.state == 1:   # Active device

                    return device.EndpointVolume

            except Exception:

                continue

        raise RuntimeError(
            "No active audio output device found."
        )

    def get(self):

        endpoint = self._endpoint()

        level = endpoint.GetMasterVolumeLevelScalar()

        return int(level * 100)

    def set(
        self,
        percent: int,
    ):

        percent = max(
            0,
            min(100, percent),
        )

        endpoint = self._endpoint()

        endpoint.SetMasterVolumeLevelScalar(
            percent / 100,
            None,
        )

        return percent

    def increase(
        self,
        step=10,
    ):

        return self.set(
            self.get() + step
        )

    def decrease(
        self,
        step=10,
    ):

        return self.set(
            self.get() - step
        )

    def mute(self):

        self._endpoint().SetMute(
            1,
            None,
        )

    def unmute(self):

        self._endpoint().SetMute(
            0,
            None,
        )


volume_manager = VolumeManager()